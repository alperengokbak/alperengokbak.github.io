import { education } from "../data/education.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const Education = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="education">
      <SectionHeader title={t("sections.educationTitle")}>
        A BSc in Software Engineering from Yasar University and an MSc in network administration at the University of Portsmouth.
      </SectionHeader>

      <div className="timeline">
        {education.map((item) => (
          <article key={item.title} className="timeline-item">
            <div className="timeline-body">
              <div className="timeline-header">
                {item.logo ? (
                  <img className="timeline-logo" src={item.logo} alt={`${item.location} logo`} width="56" height="56" loading="lazy" />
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

export default Education;
