import { certificates } from "../data/certificates.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

const TILT = 16;

// The badge leans towards the pointer and the light on it follows.
const tilt = (event) => {
  if (event.pointerType === "touch") return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  const { style } = event.currentTarget;
  style.setProperty("--tilt-x", `${(0.5 - y) * TILT * 2}deg`);
  style.setProperty("--tilt-y", `${(x - 0.5) * TILT * 2}deg`);
  style.setProperty("--shine-x", `${x * 100}%`);
  style.setProperty("--shine-y", `${y * 100}%`);
};

const settle = ({ currentTarget: { style } }) => {
  style.removeProperty("--tilt-x");
  style.removeProperty("--tilt-y");
};

const Certificates = () => {
  const { t } = useTranslation();
  return (
    <section className="section-shell" id="certificates">
      <SectionHeader title={t("sections.certificatesTitle")}>
        Microsoft Azure certifications from Fundamentals to Solutions Architect Expert, and an introductory Kubernetes course from The Linux Foundation.
      </SectionHeader>

      <div className="certificate-row">
        {certificates.map((certificate) => (
          <article key={certificate.title} className="certificate-badge-item">
            <div className="certificate-stage" onPointerMove={tilt} onPointerLeave={settle}>
              <div
                className={`certificate-medal ${certificate.issuer === "Microsoft" ? "" : "certificate-medal-plain"}`}
                style={{ "--badge": `url("${certificate.badge}")` }}
              >
                <img src={certificate.badge} alt={`${certificate.issuer} badge`} width="150" height="150" loading="lazy" />
                <span className="certificate-shine" aria-hidden="true" />
              </div>
            </div>

            <h3 className="certificate-title">{certificate.title.replace("Microsoft Certified: ", "")}</h3>

            <p className="certificate-meta">
              {certificate.issuer} · {certificate.issued}
              {certificate.credentialId && <span>ID {certificate.credentialId}</span>}
            </p>

            <a
              className="certificate-link"
              href={certificate.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t("certificates.viewCredential")} ${certificate.title}`}
            >
              {t("certificates.viewCredential")}
            </a>
          </article>
        ))}
      </div>

    </section>
  );
};

export default Certificates;
