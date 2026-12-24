import { useState } from "react";
import { stackSections } from "../data/techStack.js";
import { links, neighboursOf, positions } from "../data/techMap.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const HUES = ["var(--cat-cloud)", "var(--cat-devops)", "var(--cat-fullstack)"];

const Lines = ({ layout, active }) => {
  const offset = layout === "wide" ? 0 : 2;
  return (
    <svg className={`tech-map-lines tech-map-lines-${layout}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          className={active === a || active === b ? "is-lit" : undefined}
          x1={positions[a][offset]}
          y1={positions[a][offset + 1]}
          x2={positions[b][offset]}
          y2={positions[b][offset + 1]}
        />
      ))}
    </svg>
  );
};

const TechStack = () => {
  const { t } = useTranslation();
  const [picked, setPicked] = useState("Terraform");
  const [hovered, setHovered] = useState(null);

  const active = hovered ?? picked;
  const neighbours = neighboursOf(active);

  return (
    <section className="section-shell" id="tech">
      <SectionHeader title={t("sections.techTitle")}>
        The tools I work with, and which ones I use together. Pick one to see its connections.
      </SectionHeader>

      <div className="tech-map">
        <div className="tech-map-field">
          <Lines layout="wide" active={active} />
          <Lines layout="narrow" active={active} />

          {stackSections.flatMap((section, group) =>
            section.items.map(({ name, icon }) => {
              const [x, y, narrowX, narrowY] = positions[name];
              const state = name === active ? "is-active" : neighbours.includes(name) ? "is-near" : "";
              return (
                <button
                  key={name}
                  type="button"
                  className={`tech-node ${state}`}
                  style={{
                    "--x": `${x}%`,
                    "--y": `${y}%`,
                    "--narrow-x": `${narrowX}%`,
                    "--narrow-y": `${narrowY}%`,
                    "--hue": HUES[group],
                  }}
                  aria-pressed={name === picked}
                  aria-label={`${name}, used with ${neighboursOf(name).join(", ")}`}
                  onClick={() => setPicked(name)}
                  onPointerEnter={(event) => event.pointerType !== "touch" && setHovered(name)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(name)}
                  onBlur={() => setHovered(null)}
                >
                  <img src={icon} alt="" width="40" height="40" loading="lazy" />
                  <span>{name}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="tech-map-foot">
          <p className="tech-map-caption">
            <strong>{active}</strong> with {neighbours.join(", ")}
          </p>

          <ul className="tech-map-key">
            {stackSections.map((section, group) => (
              <li key={section.title} style={{ "--hue": HUES[group] }}>
                {section.title}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
};

export default TechStack;
