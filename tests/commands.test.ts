import { describe, expect, it } from "vitest";
import { renderCommands } from "../src/commands";

describe("renderCommands", () => {
  const profile = {
    name: "dev",
    display: "main",
    windows: [{ app: "Code", x: 0, y: 0, w: 1280, h: 900 }]
  };

  it("renders mac commands", () => {
    const result = renderCommands(profile, "mac").join("\n");
    expect(result).toContain("yabai -m window --move abs:0:0");
    expect(result).toContain("Code");
  });

  it("renders windows commands", () => {
    const result = renderCommands(profile, "windows").join("\n");
    expect(result).toContain("Write-Host");
  });
});
