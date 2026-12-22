import { act, render, screen } from "../test/utils.jsx";
import { fireEvent } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MockIntersectionObserver } from "../test/setup.js";
import ProjectPreviewVideo from "./ProjectPreviewVideo.jsx";

let play;
let pause;

beforeEach(() => {
  // jsdom has no media playback, so fire the events a browser would.
  play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function () {
    fireEvent.play(this);
    return Promise.resolve();
  });
  pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function () {
    fireEvent.pause(this);
  });
});

const setup = () => render(<ProjectPreviewVideo src="/a.mp4" poster="/a.webp" title="Notchpad" onOpen={vi.fn()} />);
const scrollTo = (isIntersecting) => act(() => MockIntersectionObserver.instances.at(-1).trigger([{ isIntersecting }]));

describe("ProjectPreviewVideo", () => {
  it("plays on screen and stops off screen", () => {
    setup();
    expect(play).not.toHaveBeenCalled();

    scrollTo(true);
    expect(play).toHaveBeenCalledTimes(1);

    scrollTo(false);
    expect(pause).toHaveBeenCalledTimes(1);
  });

  it("does not restart by itself after the visitor pauses it", () => {
    setup();
    scrollTo(true);
    fireEvent.click(screen.getByRole("button", { name: /pause the notchpad preview/i }));

    scrollTo(false);
    scrollTo(true);

    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /resume the notchpad preview/i })).toBeInTheDocument();
  });

  it("never starts by itself with reduced motion", () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
    setup();

    expect(MockIntersectionObserver.instances).toHaveLength(0);
    expect(play).not.toHaveBeenCalled();
  });
});
