import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n/useTranslation.js";

export default function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const sentinelRef = useRef(null);

  // A scroll listener would call setState on every frame of every scroll. The sentinel
  // sits 400px down the page instead, so the browser reports the crossing once.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <div ref={sentinelRef} className="back-to-top-sentinel" aria-hidden="true" />

      <button
        onClick={scrollToTop}
        className={`back-to-top ${visible ? "back-to-top-visible" : ""}`}
        aria-label={t("backToTop")}
      >
        ↑
      </button>
    </>
  );
}
