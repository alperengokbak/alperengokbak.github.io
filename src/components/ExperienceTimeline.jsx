import { milestones } from "../data/experience.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const ExperienceTimeline = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="experience">
      <SectionHeader title={t("sections.experienceTitle")}>
        I started as a full-stack developer in 2023 and moved into cloud and DevOps work in 2024. Since then I have designed and built Azure and AWS platforms for enterprise customers.
      </SectionHeader>

      <div className="timeline">
        {milestones.map((item) => (
          <article key={item.title} className="timeline-item">
            <div className="timeline-body">
              <div className="timeline-header">
                {item.logo ? (
                  <img
                    className={`timeline-logo${item.logoVariant === "dark" ? " timeline-logo--dark" : ""}`}
                    src={item.logo}
                    alt={`${item.location} logo`}
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                ) : null}
                <div className="flex flex-col gap-1 text-left">
                  <div className="timeline-period">{item.period}</div>

                  <h3 className="timeline-title">{item.title}</h3>

                  <p className="timeline-meta">{item.location}</p>

                </div>

              </div>

              <p className="mt-4 text-left [color:var(--text-secondary)] leading-relaxed">{item.summary}</p>

              <ul className="timeline-list">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

            </div>

          </article>
        ))}
      </div>

    </section>
  );
};

export default ExperienceTimeline;
