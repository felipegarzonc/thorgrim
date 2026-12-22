import { describe, expect, it } from "vitest";
import { chatSystem, fullDetailNote, limitedSystem, numbersSystem } from "./coach/opus56.ts";

describe("extra instructions for Opus 5.6", () => {
  it("leaves every other model's prompts unchanged", () => {
    for (const model of ["claude-haiku-5-5", "claude-opus-5-5", "claude-sonnet-5-6"]) {
      expect(chatSystem(model, "S")).toBe("S");
      expect(limitedSystem(model, "S", true)).toBe("S");
      expect(numbersSystem(model, "S")).toBe("S");
      expect(fullDetailNote(model)).toBeUndefined();
    }
  });

  it("adds each instruction only where it applies", () => {
    const model = "claude-opus-5-6";
    const chat = chatSystem(model, "S");
    expect(chat.startsWith("Keep each tool output small.")).toBe(true);
    expect(chat).toContain("work the calculation out");
    expect(chat).toContain("the list stays one list");
    // The chat's "about 100 words" isn't a strict limit.
    expect(chat).not.toContain("70%");
    expect(limitedSystem(model, "S")).toContain("70%");
    expect(limitedSystem(model, "S")).not.toContain("work the calculation out");
    expect(limitedSystem(model, "S", true)).toContain("work the calculation out");
    expect(numbersSystem(model, "S")).not.toContain("70%");
    expect(fullDetailNote(model)).toContain("For this answer only");
  });
});
