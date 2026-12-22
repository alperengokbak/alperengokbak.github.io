import { facts } from "../data/quickFacts.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const QuickFacts = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="snapshot">
      <SectionHeader title={t("sections.snapshotTitle")}>
        Where I work now, what I am studying, and a little about me outside work.
      </SectionHeader>

      <div className="quick-facts-grid">
        {facts.map((fact) => (
          <article key={fact.title} className="quick-fact-card">
            <p className="quick-fact-title">{fact.title}</p>

            <p className="quick-fact-body">{fact.detail}</p>

            <p className="quick-fact-meta">{fact.meta}</p>

          </article>
        ))}
      </div>

    </section>
  );
};

export default QuickFacts;
