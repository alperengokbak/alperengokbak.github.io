// Everything here ships in the public bundle, whatever its status. Unfinished studies
// live in caseStudies.drafts.js.
export const caseStudies = [];

export const caseStudyBySlug = (slug) => caseStudies.find((study) => study.slug === slug);

export const publishedCaseStudies = caseStudies.filter((study) => study.status === "published");

export const caseStudyForProject = (projectTitle) =>
  publishedCaseStudies.find((study) => study.projectTitle === projectTitle);
