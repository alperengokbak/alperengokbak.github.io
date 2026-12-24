import { flushSync } from "react-dom";

const onScreen = (el) => {
  const { top, bottom } = el.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/* Grows a card into the preview (or back) with the browser's View Transitions. Browsers
   without them, and visitors who ask for reduced motion, get the change straight away. */
export function morph(card, direction, update) {
  const canMorph =
    document.startViewTransition &&
    card &&
    onScreen(card) &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canMorph) {
    update();
    return;
  }

  // Only one element may hold each name at a time: the card and the preview take turns.
  const mark = (on) => card.classList.toggle("is-morphing", on);
  if (direction === "open") mark(true);

  const transition = document.startViewTransition(() => {
    flushSync(update);
    mark(direction === "close");
  });
  transition.finished.finally(() => mark(false));
}
