import { getPage } from "virtual:pages";
import type { Route } from "../router.js";

function renderAboutPage(): string {
  const page = getPage("about");

  if (!page) {
    return `
      <h1 class="heading-02 mb-4">About</h1>
      <div class="post-content reveal">
        <p>About page coming soon.</p>
      </div>`;
  }

  const styleTag = page.styles ? `<style>${page.styles}</style>` : "";
  return `
    ${styleTag}
    <h1 class="heading-02 mb-4">${page.title || "About"}</h1>
    <div class="post-content reveal">
      ${page.content}
    </div>`;
}

export const aboutRoute: Route = {
  id: "about",
  meta: {
    title: "About",
    description:
      "Final-year Computer Science student at HUST. I build backend services and the Kubernetes/VMware layer underneath them — Java, Spring Boot, Kafka, Docker.",
  },
  render: renderAboutPage,
};
