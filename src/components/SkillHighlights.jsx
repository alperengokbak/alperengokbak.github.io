import { skillAreas } from "../data/skills.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const SkillHighlights = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="skills">
      <SectionHeader title={t("sections.skillsTitle")}>
        What I do at work, grouped into four areas.
      </SectionHeader>

      <div className="skill-grid">
        {skillAreas.map((area) => (
          <article key={area.title} className="skill-card">
            <h3 className="skill-title">{area.title}</h3>

            <p className="[color:var(--text-secondary)] leading-relaxed">{area.description}</p>

            <div className="skill-pill-container">
              {area.stack.map((item) => (
                <span key={item} className="skill-pill">
                  {item}
                </span>
              ))}
            </div>

          </article>
        ))}
      </div>

    </section>
  );
};

export default SkillHighlights;
