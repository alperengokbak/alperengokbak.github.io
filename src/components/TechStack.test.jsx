import { render, screen } from "../test/utils.jsx";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import TechStack from "./TechStack.jsx";

it("shows what a picked tool is used with, and keeps it after the pointer leaves", async () => {
  const user = userEvent.setup();
  const { container } = render(<TechStack />);
  const caption = container.querySelector(".tech-map-caption");
  expect(caption).toHaveTextContent("Terraform with");

  const kubernetes = screen.getByRole("button", { name: /^Kubernetes, used with/ });
  await user.click(kubernetes);
  await user.unhover(kubernetes);

  expect(kubernetes).toHaveAttribute("aria-pressed", "true");
  expect(caption).toHaveTextContent("Kubernetes with Azure, Helm, Docker, Linux");
});
