#!/usr/bin/env node
import { resolve } from "node:path";
import { DEFAULT_PROFILE_FILE, loadProfiles } from "./profiles";
import { renderCommands, type TargetPlatform } from "./commands";

function usage() {
  console.log(`windowpilot

Usage:
  windowpilot list [--file <path>]
  windowpilot render <profile> [--platform mac|windows] [--file <path>]`);
}

function parseOption(flag: string, args: string[]): string | null {
  const index = args.indexOf(flag);
  if (index === -1) return null;
  return args[index + 1] ?? null;
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === "-h" || command === "--help") {
    usage();
    return;
  }

  const profileFile = resolve(parseOption("--file", args) ?? DEFAULT_PROFILE_FILE);
  const profiles = loadProfiles(profileFile);

  if (command === "list") {
    for (const profile of profiles) {
      console.log(`${profile.name} (${profile.display}) - ${profile.windows.length} windows`);
    }
    return;
  }

  if (command === "render") {
    const name = args[1];
    if (!name) {
      throw new Error("Missing profile name.");
    }

    const platform = (parseOption("--platform", args) ?? "mac") as TargetPlatform;
    if (platform !== "mac" && platform !== "windows") {
      throw new Error("Platform must be 'mac' or 'windows'.");
    }

    const profile = profiles.find((item) => item.name === name);
    if (!profile) {
      throw new Error(`Profile not found: ${name}`);
    }

    const commands = renderCommands(profile, platform);
    console.log(commands.join("\n\n"));
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
