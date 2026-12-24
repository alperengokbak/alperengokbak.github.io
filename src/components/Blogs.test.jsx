import { render } from "../test/utils.jsx";
import { expect, it } from "vitest";
import Blogs from "./Blogs.jsx";
import { posts } from "../data/blogs.js";

it("draws an icon on every post's cover", () => {
  const { container } = render(<Blogs />);
  const icons = [...container.querySelectorAll(".blog-cover-icon path")];

  expect(icons).toHaveLength(posts.length);
  icons.forEach((icon) => expect(icon.getAttribute("d")).toBeTruthy());
});
