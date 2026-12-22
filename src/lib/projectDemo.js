export const hasDemo = (project) => Boolean(project.previewVideo || project.videoLink);

export const youtubeEmbedUrl = (watchUrl) => {
  const id = new URL(watchUrl).searchParams.get("v");
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
};
