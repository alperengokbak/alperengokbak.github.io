import { render, screen } from "../test/utils.jsx";
import { describe, expect, it } from "vitest";
import SectionHeader from "./SectionHeader.jsx";

describe("SectionHeader", () => {
  it("keeps the intro whole for screen readers and hides the split words", () => {
    const { container } = render(<SectionHeader title="Skills">What I do at work.</SectionHeader>);

    expect(screen.getByRole("heading", { level: 2, name: "Skills" })).toBeInTheDocument();
    expect(screen.getByText("What I do at work.")).toHaveClass("sr-only");

    const letters = container.querySelectorAll(".section-letter");
    expect([...letters].map((letter) => letter.textContent).join("")).toBe("Skills");
    expect(letters[0].closest('[aria-hidden="true"]')).not.toBeNull();

    const words = container.querySelectorAll(".section-word");
    expect([...words].map((word) => word.textContent)).toEqual(["What", "I", "do", "at", "work."]);
    expect(words[0].closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
