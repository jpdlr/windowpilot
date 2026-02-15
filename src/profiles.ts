import { existsSync, readFileSync } from "node:fs";
import type { LayoutProfile, WindowRect } from "./types";

export const DEFAULT_PROFILE_FILE = "windowpilot.profiles.json";

export function isWindowRect(value: unknown): value is WindowRect {
  if (!value || typeof value !== "object") return false;
  const rect = value as Partial<WindowRect>;
  return (
    typeof rect.app === "string" &&
    typeof rect.x === "number" &&
    typeof rect.y === "number" &&
    typeof rect.w === "number" &&
    typeof rect.h === "number"
  );
}

export function isLayoutProfile(value: unknown): value is LayoutProfile {
  if (!value || typeof value !== "object") return false;
  const profile = value as Partial<LayoutProfile>;
  return (
    typeof profile.name === "string" &&
    typeof profile.display === "string" &&
    Array.isArray(profile.windows) &&
    profile.windows.every((window) => isWindowRect(window))
  );
}

export function loadProfiles(filePath: string): LayoutProfile[] {
  if (!existsSync(filePath)) {
    throw new Error(`Profile file not found: ${filePath}`);
  }

  const raw = readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) {
    throw new Error("Profile file must contain an array of profiles.");
  }

  const profiles = parsed.filter(isLayoutProfile);
  if (profiles.length === 0) {
    throw new Error("No valid layout profiles found.");
  }

  return profiles;
}
