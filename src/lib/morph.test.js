import { afterEach, expect, it, vi } from "vitest";
import { morph } from "./morph.js";

afterEach(() => {
  delete document.startViewTransition;
});

it("updates straight away where View Transitions are missing", () => {
  const update = vi.fn();
  morph(document.createElement("div"), "open", update);
  expect(update).toHaveBeenCalledTimes(1);
});

it("skips the animation for visitors who ask for reduced motion", () => {
  document.startViewTransition = vi.fn();
  window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  const update = vi.fn();
  const card = document.createElement("div");
  card.getBoundingClientRect = () => ({ top: 0, bottom: 100 });

  morph(card, "open", update);

  expect(update).toHaveBeenCalledTimes(1);
  expect(document.startViewTransition).not.toHaveBeenCalled();
});

it("names the card only while it is moving", async () => {
  document.startViewTransition = (callback) => {
    callback();
    return { finished: Promise.resolve() };
  };
  const card = document.createElement("div");
  card.getBoundingClientRect = () => ({ top: 0, bottom: 100 });

  morph(card, "close", () => {});
  expect(card).toHaveClass("is-morphing");
  await Promise.resolve();
  await Promise.resolve();
  expect(card).not.toHaveClass("is-morphing");
});
