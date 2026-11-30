import {
  Cog,
  Droplets,
  Fuel,
  Mountain,
  Pill,
  Target,
  TreePine,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import type { ResourceId } from "@/game/config";

export const RES_ICON: Record<ResourceId, LucideIcon> = {
  food: Wheat,
  water: Droplets,
  wood: TreePine,
  metal: Cog,
  stone: Mountain,
  meds: Pill,
  ammo: Target,
  fuel: Fuel,
};

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

