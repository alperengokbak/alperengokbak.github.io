import { render } from "../test/utils.jsx";
import { describe, expect, it } from "vitest";
import SkillTicker from "./SkillTicker.jsx";

describe("SkillTicker", () => {
  it("is hidden from screen readers and repeats one identical copy for the loop", () => {
    const { container } = render(<SkillTicker />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");

    const groups = container.querySelectorAll(".skill-ticker-group");
    expect(groups).toHaveLength(2);
    expect(groups[0].children.length).toBeGreaterThan(0);
    expect(groups[1].innerHTML).toBe(groups[0].innerHTML);
  });
});
