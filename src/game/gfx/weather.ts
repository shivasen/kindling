import * as THREE from "three";
import { atmo, fogUniforms } from "./atmosphere";
import { GLSL_HASH } from "./glsl";
import { GLSL_TERRAIN_HEIGHT, type Terrain } from "./terrain";

/**
 * Rain: thousands of streaks wrapped in a box that travels with the camera, animated
 * entirely on the GPU (position = hash(instance) + time). Streaks lean with the wind and
 * vanish where they meet the terrain; splashes are handled by the puddle shader.
 */

const VERT = /* glsl */ `
uniform vec3 uCam;
uniform float uTime;
uniform float uAmount;
uniform vec4 uWindR;
varying float vAlpha;
${GLSL_HASH}
${GLSL_TERRAIN_HEIGHT}
#include <fog_pars_vertex>
void main() {
  float id = float(gl_InstanceID);
  vec3 r = kHash33(vec3(id * 0.137, id * 0.0731, id * 0.0193));
  // Only part of the pool falls in light rain.
  float keep = step(r.z * 0.999, uAmount);
  const vec3 BOX = vec3(36.0, 24.0, 36.0);
  float speed = 11.0 + r.x * 3.0;
  vec3 wind = vec3(uWindR.x, 0.0, uWindR.y) * uWindR.z * 4.0;
  vec3 vel = vec3(wind.x, -speed, wind.z);
  vec3 p = r * BOX;
  p.y = mod(p.y - uTime * speed, BOX.y);
  p.xz = mod(p.xz + wind.xz * uTime * 0.35 - uCam.xz, BOX.xz) - BOX.xz * 0.5 + uCam.xz;
  p.y += uCam.y - BOX.y * 0.35;
  float ground = terrainH(p.xz);
  float above = step(ground, p.y);
  vec3 dir = normalize(vel);
  vec3 camFwd = normalize(p - cameraPosition);
  vec3 side = normalize(cross(dir, camFwd));
  float len = 0.55 + r.y * 0.3;
  vec3 wp = p + dir * position.y * len + side * position.x * 0.02;
  vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float dist = length(p - cameraPosition);
  vAlpha = keep * above * (1.0 - smoothstep(10.0, 18.0, dist)) * smoothstep(0.4, 1.5, dist) * (0.5 - position.y);
  #include <fog_vertex>
}
`;

const FRAG = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
#include <fog_pars_fragment>
void main() {
  if (vAlpha < 0.01) discard;
  gl_FragColor = vec4(uColor, vAlpha * 0.55);
  #include <fog_fragment>
}
`;

export class Rain {
  readonly mesh: THREE.Mesh;
  private u: Record<string, THREE.IUniform>;
  private amount = 0;

  constructor(terrain: Terrain, count: number) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = count;
    this.u = {
      ...fogUniforms(),
      uCam: { value: new THREE.Vector3() },
      uTime: { value: 0 },
      uAmount: { value: 0 },
      uWindR: { value: atmo.wind },
      uColor: { value: new THREE.Color(0.6, 0.65, 0.72) },
      tHeight: { value: terrain.heightTex },
      uTerrBox: { value: terrain.box },
    };
    const m = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      fog: true,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.mesh.visible = false;
  }

  update(dt: number, cam: THREE.Camera, weather: number, time: number, light: number, flash: number): void {
    const target = weather === 2 ? 1 : weather === 1 ? 0.55 : 0;
    this.amount += (target - this.amount) * Math.min(1, dt * 0.15);
    this.mesh.visible = this.amount > 0.01;
    if (!this.mesh.visible) return;
    (this.u.uCam!.value as THREE.Vector3).copy(cam.position);
    this.u.uTime!.value = time;
    this.u.uAmount!.value = this.amount;
    const l = 0.25 + light * 0.6 + flash * 2;
    (this.u.uColor!.value as THREE.Color).setRGB(0.62 * l, 0.66 * l, 0.74 * l);
  }

  setCount(n: number): void {
    (this.mesh.geometry as THREE.InstancedBufferGeometry).instanceCount = n;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
