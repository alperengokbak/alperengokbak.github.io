import { posts } from "../data/blogs.js";
import { useTranslation } from "../i18n/useTranslation.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Blogs() {
  const { t } = useTranslation();

  return (
    <section className="section-shell" id="blogs">
      <SectionHeader title={t("sections.blogsTitle")}>
        Step-by-step posts I write on Medium about Azure, containers, Kubernetes and secure remote access.
      </SectionHeader>

      <div className="blog-card-grid">
        {posts.map((post) => (
          <a
            key={post.slug}
            href={post.href}
            target="_blank"
            rel="noreferrer"
            className="blog-card"
            style={{ "--card-accent": post.accent }}
          >
            {}
            <div className="blog-card-media">
              {post.image ? (
                <img
                  src={post.image}
                  alt=""
                  width="800"
                  height="450"
                  loading="lazy"
                  className={post.imageBg ? "blog-card-img-contain" : undefined}
                  style={post.imageBg ? { backgroundColor: post.imageBg } : undefined}
                />
              ) : (
                <div className="blog-card-media-placeholder" aria-hidden="true" />
              )}
              <span className="blog-card-pill">{post.topic}</span>

            </div>

            <div className="blog-card-body">
              <p className="blog-card-date">{post.date}</p>

              <h3 className="blog-card-title">{post.title}</h3>

              <p className="blog-card-summary">{post.summary}</p>

              <div className="blog-card-tags">
                {post.tags.map((tag) => (
                  <span key={`${post.slug}-${tag}`}>{tag}</span>
                ))}
              </div>

              <span className="blog-card-link">{t("blogs.readStory")}</span>

            </div>

          </a>
        ))}
      </div>

    </section>
  );
}
