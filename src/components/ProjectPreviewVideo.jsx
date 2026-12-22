import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../i18n/useTranslation.js";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A silent looping preview. Nothing is downloaded until it is on screen, it stops when it
   leaves, and it never starts by itself for visitors who ask for reduced motion. */
const ProjectPreviewVideo = ({ src, poster, title, onOpen }) => {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  const stoppedByVisitor = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Browsers may refuse to autoplay (Low Power Mode); the poster and play button remain.
  const play = () => videoRef.current?.play()?.catch(() => {});

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stoppedByVisitor.current) play();
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    stoppedByVisitor.current = isPlaying;
    if (isPlaying) videoRef.current.pause();
    else play();
  };

  return (
    <div className="project-preview">
      <button
        type="button"
        className="project-card-media"
        onClick={() => {
          videoRef.current.pause();
          onOpen();
        }}
        aria-label={t("projects.playDemo", { title })}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          width="1280"
          height="720"
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </button>

      <button
        type="button"
        className="project-preview-toggle"
        onClick={toggle}
        aria-label={t(isPlaying ? "projects.pausePreview" : "projects.resumePreview", { title })}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={isPlaying ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </div>
  );
};

export default ProjectPreviewVideo;
