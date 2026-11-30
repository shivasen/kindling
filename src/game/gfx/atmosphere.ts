import * as THREE from "three";

/**
 * Global atmosphere state shared by every material in the scene.
 *
 * Built-in materials clone their uniforms from `THREE.ShaderLib`, which would give each
 * material a private copy. Typed arrays survive `UniformsUtils.clone` by reference, so
 * every material ends up pointing at the same buffers below and one write per frame
 * updates fog, wetness and wind everywhere without touching individual materials.
 */
export const atmo = {
  /** Direction towards the sun (or moon at night), world space. */
  sunDir: new Float32Array([0.4, 0.6, 0.3]),
  /** Colour of fog when looking towards the sun: in-scattering glow. */
  sunCol: new Float32Array([1, 0.8, 0.6]),
  /** x: density, y: height falloff, z: fog floor height, w: distance fog start. */
  params: new Float32Array([0.012, 0.08, 0, 160]),
  /** x: surface wetness 0..1, y: puddle amount 0..1, z: time, w: rain intensity. */
  wet: new Float32Array([0, 0, 0, 0]),
  /** x,y: wind direction, z: strength, w: time. */
  wind: new Float32Array([0.8, 0.6, 0.4, 0]),
};

let installed = false;

const FOG_PARS_VERTEX = /* glsl */ `
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
#endif
`;

const FOG_VERTEX = /* glsl */ `
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // viewMatrix is rigid, so its inverse is the transpose of the rotation.
  vFogWorldPos = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif
`;

const FOG_PARS_FRAGMENT = /* glsl */ `
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorldPos;
  uniform vec3 fogSunDir;
  uniform vec3 fogSunCol;
  uniform vec4 fogParams;
  uniform vec4 wetParams;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif

  float kPuddleHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float kPuddleNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(kPuddleHash(i), kPuddleHash(i + vec2(1.0, 0.0)), u.x),
               mix(kPuddleHash(i + vec2(0.0, 1.0)), kPuddleHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
#endif
`;

const FOG_FRAGMENT = /* glsl */ `
#ifdef USE_FOG
  {
    vec3 fogRay = vFogWorldPos - cameraPosition;
    float fogDist = length(fogRay);
    vec3 fogDir = fogRay / max(fogDist, 1e-4);
    float fFall = max(fogParams.y, 1e-4);
    float camH = cameraPosition.y - fogParams.z;
    float rd = fogDir.y * fFall;
    float base = fogParams.x * exp(-camH * fFall);
    // Analytic integral of an exponential height fog along the view ray.
    float amt = abs(rd) > 1e-4 ? base * (1.0 - exp(-fogDist * rd)) / rd : base * fogDist;
    float fogFactor = 1.0 - exp(-max(amt, 0.0));
    #ifndef FOG_EXP2
      fogFactor = max(fogFactor, smoothstep(fogNear, fogFar, vFogDepth));
    #endif
    float sunAmt = pow(max(dot(fogDir, fogSunDir), 0.0), 6.0);
    vec3 fCol = mix(fogColor, fogSunCol, sunAmt);
    #ifdef KD_ADDITIVE
      gl_FragColor.rgb *= 1.0 - fogFactor;
    #else
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fCol, fogFactor);
    #endif
  }
#endif
`;

/** Prepended to lights_physical_fragment: rain darkens porous surfaces and gathers in puddles. */
const WET_FRAGMENT = /* glsl */ `
#if defined( USE_FOG ) && !defined( KD_DRY )
  {
    vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    float upness = clamp(dot(normal, upV), 0.0, 1.0);
    float wet = wetParams.x * mix(0.45, 1.0, upness);
    float porous = 1.0 - metalnessFactor;
    diffuseColor.rgb *= mix(1.0, 0.62, wet * porous);
    roughnessFactor = mix(roughnessFactor, max(0.1, roughnessFactor * 0.35), wet);
    #ifdef KD_PUDDLES
      float pn = kPuddleNoise(vFogWorldPos.xz * 0.19) * 0.65 + kPuddleNoise(vFogWorldPos.xz * 0.71) * 0.35;
      float puddle = wetParams.y * smoothstep(0.52, 0.66, pn) * smoothstep(0.9, 0.98, upness);
      // Rain rings: expanding ripples on a jittered grid.
      vec2 rc = vFogWorldPos.xz * 2.3;
      vec2 ci = floor(rc);
      vec2 cf = fract(rc) - 0.5;
      float ph = fract(wetParams.z * 0.9 + kPuddleHash(ci) * 7.0);
      float ring = sin(clamp(length(cf) - ph * 0.5, -0.05, 0.05) * 62.8) * (1.0 - ph) * wetParams.w;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.45, puddle);
      roughnessFactor = mix(roughnessFactor, 0.03, puddle);
      normal = normalize(mix(normal, upV, puddle * 0.9) + puddle * ring * 0.15 * vec3(cf.x, 0.0, cf.y));
    #endif
  }
#endif
`;

/**
 * Patch three's fog and lighting chunks once, before any material compiles.
 * Adds exponential height fog with sun in-scattering and rain wetness to every
 * built-in lit material.
 */
export function installAtmosphere(): void {
  if (installed) return;
  installed = true;
  const chunk = THREE.ShaderChunk as unknown as Record<string, string>;
  chunk.fog_pars_vertex = FOG_PARS_VERTEX;
  chunk.fog_vertex = FOG_VERTEX;
  chunk.fog_pars_fragment = FOG_PARS_FRAGMENT;
  chunk.fog_fragment = FOG_FRAGMENT;
  chunk.lights_physical_fragment = WET_FRAGMENT + chunk.lights_physical_fragment;

  const lib = THREE.ShaderLib as unknown as Record<string, { uniforms: Record<string, THREE.IUniform> }>;
  for (const key of Object.keys(lib)) {
    const u = lib[key]!.uniforms;
    if (!u || !("fogColor" in u)) continue;
    Object.assign(u, atmoUniforms());
  }
}

/** Uniform entries that alias the shared atmosphere buffers. For custom ShaderMaterials with fog. */
export function atmoUniforms(): Record<string, THREE.IUniform> {
  return {
    fogSunDir: { value: atmo.sunDir },
    fogSunCol: { value: atmo.sunCol },
    fogParams: { value: atmo.params },
    wetParams: { value: atmo.wet },
  };
}

/** Uniforms a custom ShaderMaterial needs to take part in scene fog. */
export function fogUniforms(): Record<string, THREE.IUniform> {
  return { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...atmoUniforms() };
}

export function setVec3(dst: Float32Array, x: number, y: number, z: number): void {
  dst[0] = x;
  dst[1] = y;
  dst[2] = z;
}
