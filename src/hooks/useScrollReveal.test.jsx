import { render, act, fireEvent } from "../test/utils.jsx";
import { describe, expect, it } from "vitest";
import { useScrollReveal } from "./useScrollReveal.js";
import { MockIntersectionObserver } from "../test/setup.js";

function Page() {
  const ref = useScrollReveal();
  return (
    <main ref={ref}>
      <div className="section-header" data-testid="header" />
      <div className="skill-card" data-testid="card">
        <p data-testid="card-text">Azure</p>
      </div>
      <div data-testid="timeline">
        <div className="timeline-item" data-testid="item-0" />
        <div className="timeline-item" data-testid="item-1" />
      </div>
    </main>
  );
}

const observers = () => {
  const [revealer, drawer, reader] = MockIntersectionObserver.instances.slice(-3);
  return { revealer, drawer, reader };
};

describe("useScrollReveal", () => {
  it("hides and observes headers, cards and timeline entries", () => {
    const { getByTestId } = render(<Page />);

    expect(observers().revealer.observed.size).toBe(4);
    expect(getByTestId("header")).toHaveClass("reveal");
    expect(getByTestId("card")).not.toHaveClass("visible");
  });

  it("reveals only what is on screen, and only once", () => {
    const { getByTestId } = render(<Page />);
    const { revealer } = observers();
    const card = getByTestId("card");

    act(() =>
      revealer.trigger([
        { target: card, isIntersecting: true },
        { target: getByTestId("header"), isIntersecting: false },
      ])
    );

    expect(card).toHaveClass("visible");
    expect(revealer.observed.has(card)).toBe(false);
    expect(getByTestId("header")).not.toHaveClass("visible");
  });

  it("uses a zero threshold so cards taller than the viewport still reveal", () => {
    render(<Page />);

    expect(observers().revealer.options.threshold).toBe(0);
  });

  it("draws the timeline line once an entry is reached", () => {
    const { getByTestId } = render(<Page />);
    const { drawer } = observers();
    const item = getByTestId("item-0");

    act(() => drawer.trigger([{ target: item, isIntersecting: true }]));

    expect(item).toHaveClass("is-reached");
    expect(drawer.observed.has(item)).toBe(false);
  });

  it("marks the entry being read, and clears the list when none is", () => {
    const { getByTestId } = render(<Page />);
    const { reader } = observers();
    const [first, second, list] = ["item-0", "item-1", "timeline"].map((id) => getByTestId(id));

    act(() => reader.trigger([{ target: first, isIntersecting: true }]));
    act(() =>
      reader.trigger([
        { target: first, isIntersecting: false },
        { target: second, isIntersecting: true },
      ])
    );
    expect(first).not.toHaveClass("is-current");
    expect(second).toHaveClass("is-current");
    expect(list).toHaveClass("has-current");

    act(() => reader.trigger([{ target: second, isIntersecting: false }]));
    expect(list).not.toHaveClass("has-current");
  });

  it("tells a card where the pointer is", () => {
    const { getByTestId } = render(<Page />);

    fireEvent.pointerMove(getByTestId("card-text"));

    expect(getByTestId("card").style.getPropertyValue("--pointer-x")).toMatch(/px$/);
  });

  it("disconnects every observer on unmount", () => {
    const { unmount } = render(<Page />);
    const all = Object.values(observers());

    unmount();

    expect(all.every((observer) => observer.disconnected)).toBe(true);
  });
});
