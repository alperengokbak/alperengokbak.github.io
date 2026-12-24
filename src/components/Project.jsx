import { useRef, useState } from "react";
import ArchitectureDiagram from "./ArchitectureDiagram.jsx";
import { morph } from "../lib/morph.js";
import ProjectLightbox from "./ProjectLightbox";
import { projects, projectCategories } from "../data/projects.js";
import { Link } from "react-router-dom";
import { caseStudyForProject } from "../data/caseStudies.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";
import ProjectPreviewVideo from "./ProjectPreviewVideo.jsx";
import { hasDemo } from "../lib/projectDemo.js";

const ALL = "All";
const FILTERS = [ALL, ...projectCategories];

const ACCENT_VAR = {
  FullStack: "var(--cat-fullstack)",
  Cloud: "var(--cat-cloud)",
  DevOps: "var(--cat-devops)",
};
const accentFor = (category) => ACCENT_VAR[category] ?? "var(--cat-neutral)";

export default function Project() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);
  const [startPlaying, setStartPlaying] = useState(false);
  const [activeFilter, setActiveFilter] = useState(ALL);

  const filtered = activeFilter === ALL ? projects : projects.filter((p) => p.category === activeFilter);

  const cards = useRef(new Map());

  const show = (i, play = false) => {
    setStartPlaying(play);
    setOpenIndex(i);
  };

  // The card grows into the preview, and shrinks back into whichever card is showing.
  const open = (i, play) => morph(cards.current.get(filtered[i].title), "open", () => show(i, play));

  const closeLightbox = () =>
    morph(cards.current.get(filtered[openIndex]?.title), "close", () => setOpenIndex(null));

  const changeFilter = (next) => {
    setOpenIndex(null);
    setActiveFilter(next);
  };

  const renderCard = (project, i) => (
    <article
      key={project.title}
      ref={(node) => {
        if (node) cards.current.set(project.title, node);
        else cards.current.delete(project.title);
      }}
      className={`project-card ${project.featured ? "project-card-featured" : ""}`}
      style={{ "--project-accent": accentFor(project.category) }}
    >
      {project.previewVideo ? (
        <ProjectPreviewVideo
          src={project.previewVideo}
          poster={project.imgSrc}
          title={project.title}
          onOpen={() => open(i, true)}
        />
      ) : (
        <button
          type="button"
          className="project-card-media"
          onClick={() => open(i, hasDemo(project))}
          aria-label={t(hasDemo(project) ? "projects.playDemo" : "projects.openPreview", { title: project.title })}
        >
          {project.diagram ? (
            <ArchitectureDiagram name={project.diagram} title={project.title} />
          ) : (
            <span className="browser-frame">
              <span className="browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <img src={project.imgSrc} alt={project.title} width="640" height="384" loading="lazy" />
            </span>
          )}
          {hasDemo(project) && <span className="play-badge" aria-hidden="true" />}
        </button>
      )}

      <div className="project-card-body">
        {project.timeframe && <p className="project-card-pill">{project.timeframe}</p>}

        <h3 className="project-card-title">{project.title}</h3>

        <p className="project-card-summary">{project.description}</p>

        <div className="project-card-tags">
          {project.badges?.map((badge) => (
            <span key={`${project.title}-${badge}`}>{badge}</span>
          ))}
        </div>

        <div className="project-card-actions">
          {hasDemo(project) && (
            <button
              type="button"
              className="project-card-action project-card-action-secondary"
              onClick={() => open(i, true)}
            >
              {t("projects.watchDemo")}
            </button>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="project-card-action">
              {t(`projects.${project.linkLabel ?? "viewProject"}`)}
            </a>
          )}

          {project.apiLink && (
            <a href={project.apiLink} target="_blank" rel="noreferrer" className="project-card-action project-card-action-secondary">
              {t("projects.viewApi")}
            </a>
          )}

          {caseStudyForProject(project.title) && (
            <Link
              to={`/case-studies/${caseStudyForProject(project.title).slug}`}
              className="project-card-action project-card-action-study"
            >
              {t("projects.readCaseStudy")}
            </Link>
          )}
        </div>

      </div>

    </article>
  );

  return (
    <section className="section-shell" id="projects">
      <SectionHeader title={t("sections.projectsTitle")}>
        Notchpad, a macOS app I build in my own time, then my cloud and DevOps projects and the full-stack apps I built before I moved into infrastructure.
      </SectionHeader>

      <div className="filter-bar" role="group" aria-label={t("projects.filterLabel")}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`filter-pill ${activeFilter === f ? "filter-pill-active" : ""}`}
            aria-pressed={activeFilter === f}
          >
            {f === ALL ? t("projects.all") : f}
          </button>
        ))}
      </div>

      {filtered.map((project, i) => project.featured && renderCard(project, i))}

      <div className="project-card-grid">
        {filtered.map((project, i) => !project.featured && renderCard(project, i))}
      </div>

      <ProjectLightbox
        projects={filtered}
        index={openIndex}
        onClose={closeLightbox}
        onIndexChange={(next) => show(next)}
        startPlaying={startPlaying}
      />

    </section>
  );
}
