/* Where each tool sits on the map, in percent: [x, y] on wide screens, then on phones. */
export const positions = {
  Git: [8, 14, 50, 7],
  "GitHub Actions": [17, 42, 17, 7],
  "Azure DevOps": [30, 10, 83, 7],
  Terraform: [40, 44, 50, 27],
  "Azure Bicep": [49, 10, 83, 27],
  AWS: [27, 66, 17, 27],
  Azure: [59, 40, 83, 47],
  Kubernetes: [73, 18, 50, 47],
  Helm: [90, 10, 17, 47],
  Docker: [90, 42, 17, 66],
  Linux: [73, 60, 50, 66],
  Python: [90, 82, 17, 86],
  PostgreSQL: [58, 82, 83, 66],
  "Node.js": [40, 88, 83, 86],
  JavaScript: [12, 86, 50, 86],
};

/* Pairs used together in the work, projects and posts listed on this site. */
export const links = [
  ["Git", "GitHub Actions"],
  ["Git", "Azure DevOps"],
  ["GitHub Actions", "Terraform"],
  ["Azure DevOps", "Terraform"],
  ["Azure DevOps", "Azure Bicep"],
  ["Terraform", "AWS"],
  ["Terraform", "Azure"],
  ["Azure Bicep", "Azure"],
  ["Azure", "Kubernetes"],
  ["Azure", "PostgreSQL"],
  ["Kubernetes", "Helm"],
  ["Kubernetes", "Docker"],
  ["Kubernetes", "Linux"],
  ["Docker", "Python"],
  ["PostgreSQL", "Node.js"],
  ["Node.js", "JavaScript"],
];

export const neighboursOf = (name) =>
  links.filter((pair) => pair.includes(name)).map(([a, b]) => (a === name ? b : a));
