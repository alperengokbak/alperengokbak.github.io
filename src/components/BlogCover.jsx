const ICONS = {
  network: "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM4 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM20 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM4 17.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM20 17.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM5.2 6l5 4.2M18.8 6l-5 4.2M5.2 18l5-4.2M18.8 18l-5-4.2",
  "shield-box": "M12 2.5l8 3v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10v-6ZM8.5 9.5L12 7.5l3.5 2v4L12 15.5l-3.5-2ZM8.5 9.5l3.5 2 3.5-2M12 11.5v4",
  "cloud-pc": "M3 4h18v12H3ZM9 20h6M12 16v4M9.5 12.5h5.2a1.8 1.8 0 0 0 .2-3.6 3 3 0 0 0-5.7-.2 2 2 0 0 0 .3 3.8Z",
  disc: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM12 5.8A6.2 6.2 0 0 1 18.2 12",
  tunnel: "M6 11h12v9H6ZM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 14.5v2M1.5 15.5H6M18 15.5h4.5",
  wheel: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12 1.5V10M12 14v8.5M1.5 12H10M14 12h8.5M4.6 4.6l6 6M13.4 13.4l6 6M19.4 4.6l-6 6M10.6 13.4l-6 6",
  box: "M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5ZM3.5 7.5L12 12l8.5-4.5M12 12v9M7.7 5.3l8.6 4.5",
  asterisk: "M7 6.5v11M2.3 9.2l9.4 5.6M11.7 9.2l-9.4 5.6M17.5 6.5v11M13.5 9.2l8.5 5.6M22 9.2l-8.5 5.6",
  page: "M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6",
};

/* One dark cover for every post: its icon, lit in the topic colour. */
const BlogCover = ({ icon }) => (
  <div className="blog-cover" aria-hidden="true">
    <svg className="blog-cover-icon" viewBox="0 0 24 24">
      <path d={ICONS[icon]} />
    </svg>
  </div>
);

export default BlogCover;
