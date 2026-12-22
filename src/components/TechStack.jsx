import { stackSections } from "../data/techStack.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const TechStack = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="tech">
      <SectionHeader title={t("sections.techTitle")}>
        The tools I work with, grouped by what I use them for.
      </SectionHeader>

      <div className="tech-stack-grid">
        {stackSections.map((section) => (
          <article key={section.title} className="tech-stack-card">
            <h3 className="tech-stack-title">{section.title}</h3>

            <div className="tech-icon-grid">
              {section.items.map((item) => (
                <div key={item.name} className="tech-icon-chip">
                  <img src={item.icon} alt={`${item.name} logo`} width="40" height="40" loading="lazy" />
                  <span>{item.name}</span>

                </div>
              ))}
            </div>

          </article>
        ))}
      </div>

    </section>
  );
};

export default TechStack;
