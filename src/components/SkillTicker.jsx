const SKILLS = [
  "Microsoft Azure",
  "Terraform",
  "Kubernetes",
  "Azure Bicep",
  "Azure DevOps",
  "GitHub Actions",
  "CI/CD Pipelines",
  "Docker",
  "Helm",
  "Linux",
  "Python",
  "AWS",
];

/* Decorative: the same skills are listed in full further down, so screen readers skip it.
   The second copy follows the first, which is what makes the loop seamless. */
const SkillTicker = () => (
  <div className="skill-ticker" aria-hidden="true">
    <div className="skill-ticker-track">
      {[0, 1].map((copy) => (
        <ul key={copy} className="skill-ticker-group">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default SkillTicker;
