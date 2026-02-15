import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import { loadProfiles } from "../src/profiles";

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe("loadProfiles", () => {
  it("loads valid profiles", () => {
    const dir = mkdtempSync(join(tmpdir(), "windowpilot-"));
    tempDirs.push(dir);
    const file = join(dir, "profiles.json");
    writeFileSync(file, JSON.stringify([{ name: "work", display: "main", windows: [{ app: "Code", x: 0, y: 0, w: 100, h: 100 }] }]));

    const profiles = loadProfiles(file);
    expect(profiles).toHaveLength(1);
    expect(profiles[0].name).toBe("work");
  });

  it("throws on invalid file content", () => {
    const dir = mkdtempSync(join(tmpdir(), "windowpilot-"));
    tempDirs.push(dir);
    const file = join(dir, "profiles.json");
    writeFileSync(file, JSON.stringify({ bad: true }));

    expect(() => loadProfiles(file)).toThrow();
  });
});
