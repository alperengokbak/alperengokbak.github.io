import { describe, expect, it } from "vitest";
import { CAREER_START, experiencePhrase, yearsOfExperience } from "./experience.js";

const at = (year, month) => new Date(year, month);

describe("yearsOfExperience", () => {
  it("counts whole years from the career start", () => {
    expect(yearsOfExperience(at(2026, 7))).toBe(3);
  });

  it("rounds down, so it never overstates", () => {
    expect(yearsOfExperience(at(2026, 5))).toBe(2);
  });

  it("ticks over on the anniversary month", () => {
    expect(yearsOfExperience(at(2026, 6))).toBe(3);
  });

  it("never returns a negative for a date before the start", () => {
    expect(yearsOfExperience(at(2020, 0))).toBe(0);
  });
});

describe("experiencePhrase", () => {
  it("spells the number out rather than using a digit", () => {
    expect(experiencePhrase(at(2026, 7))).toBe("over three years of experience");
  });

  it("uses the singular before two years", () => {
    expect(experiencePhrase(at(2025, 0))).toBe("over a year of experience");
  });

  it("handles the first year", () => {
    expect(experiencePhrase(at(2023, 8))).toBe("under a year of experience");
  });

  it("keeps working past the words table", () => {
    expect(experiencePhrase(at(2100, 0))).toContain("years of experience");
  });

  it("stays in step with the earliest role in the timeline", () => {
    expect(CAREER_START.getFullYear()).toBe(2023);
    expect(CAREER_START.getMonth()).toBe(6);
  });
});
