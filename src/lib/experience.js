// First professional role: Full-Stack Web Developer at Univenn, 07/2023.
// Keep this in step with the last entry in src/data/experience.js.
export const CAREER_START = new Date(2023, 6);

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

export function yearsOfExperience(now = new Date()) {
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth());
  return Math.max(0, Math.floor(months / 12));
}

// Rendered into the hero summary so the claim cannot go stale. It rounds down, so it
// understates rather than overstates in the month either side of an anniversary.
export function experiencePhrase(now = new Date()) {
  const years = yearsOfExperience(now);
  if (years < 1) return "under a year of experience";
  if (years === 1) return "over a year of experience";
  return `over ${WORDS[years] ?? years} years of experience`;
}
