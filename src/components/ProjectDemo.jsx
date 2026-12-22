import { useEffect, useRef, useState } from "react";
import { youtubeEmbedUrl } from "../lib/projectDemo.js";
import { useTranslation } from "../i18n/useTranslation.js";

/* The demo inside the lightbox. YouTube is only contacted once the visitor presses play;
   until then this is the project's own screenshot. */
const ProjectDemo = ({ project, startPlaying }) => {
  const { t } = useTranslation();
  const frameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(startPlaying);
  const [pressedHere, setPressedHere] = useState(false);

  // The play button disappears when pressed, so hand its focus to the player.
  useEffect(() => {
    if (pressedHere) frameRef.current?.focus();
  }, [pressedHere]);

  if (project.previewVideo) {
    return (
      <video
        className="project-demo"
        src={project.previewVideo}
        poster={project.imgSrc}
        controls
        playsInline
        preload="none"
        autoPlay={startPlaying}
        aria-label={t("projects.demoOf", { title: project.title })}
      />
    );
  }

  if (isPlaying) {
    return (
      <iframe
        ref={frameRef}
        className="project-demo"
        src={youtubeEmbedUrl(project.videoLink)}
        title={t("projects.demoOf", { title: project.title })}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <button
      type="button"
      className="project-demo project-demo-poster"
      onClick={() => {
        setIsPlaying(true);
        setPressedHere(true);
      }}
      aria-label={t("projects.playDemo", { title: project.title })}
    >
      <img src={project.imgSrc} alt={`${project.title} preview`} />
      <span className="play-badge" aria-hidden="true" />
    </button>
  );
};

export default ProjectDemo;
