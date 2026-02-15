import type { LayoutProfile } from "./types";

export type TargetPlatform = "mac" | "windows";

export function renderCommands(profile: LayoutProfile, platform: TargetPlatform): string[] {
  if (platform === "mac") {
    return profile.windows.map((window) => {
      const app = window.app.replace(/"/g, "\\\"");
      return [
        `# ${app}`,
        `yabai -m query --windows --app \"${app}\"`,
        `yabai -m window --move abs:${window.x}:${window.y}`,
        `yabai -m window --resize abs:${window.w}:${window.h}`
      ].join("\n");
    });
  }

  return profile.windows.map((window) => {
    return [
      `# ${window.app}`,
      `Write-Host \"Move ${window.app} -> (${window.x},${window.y}) size (${window.w}x${window.h})\"`
    ].join("\n");
  });
}
