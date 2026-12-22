import { useLayoutEffect, useRef } from "react";

const CARDS =
  ".quick-fact-card, .skill-card, .tech-stack-card, .certificate-card, .timeline-body, .project-card, .blog-card, .connect-section";
const REVEALED =
  ".section-header, .quick-fact-card, .skill-card, .tech-stack-card, .certificate-card, .timeline-item, .project-card, .blog-card, .connect-section";

/* All the scroll and pointer motion inside <main>. Classes are added here rather than in
   the markup, so anything mounted later (a filtered project card) is simply visible. */
export function useScrollReveal() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = [...el.querySelectorAll(REVEALED)];
    const items = [...el.querySelectorAll(".timeline-item")];

    // Cards on the same row enter one after another.
    const order = targets.map((target) =>
      [...target.parentElement.children].filter((s) => s.offsetTop === target.offsetTop).indexOf(target)
    );
    targets.forEach((target, i) => {
      target.style.setProperty("--row-index", Math.max(order[i], 0));
      target.classList.add("reveal");
    });

    // Threshold stays 0: a tall timeline card may never have a large share on screen.
    const revealer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          revealer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    targets.forEach((target) => revealer.observe(target));

    // The timeline line draws itself once an entry reaches the middle of the screen.
    const drawer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-reached");
          drawer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -45% 0px" }
    );

    // A thin band near the middle of the screen decides which entry is being read.
    const reader = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.target.classList.toggle("is-current", entry.isIntersecting));
        entries.forEach(({ target: { parentElement: list } }) =>
          list.classList.toggle("has-current", Boolean(list.querySelector(".is-current")))
        );
      },
      { rootMargin: "-42% 0px -57% 0px" }
    );
    items.forEach((item) => {
      drawer.observe(item);
      reader.observe(item);
    });

    const followPointer = (event) => {
      const card = event.target.closest?.(CARDS);
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
    };
    el.addEventListener("pointermove", followPointer, { passive: true });

    return () => {
      [revealer, drawer, reader].forEach((observer) => observer.disconnect());
      el.removeEventListener("pointermove", followPointer);
    };
  }, []);

  return ref;
}
