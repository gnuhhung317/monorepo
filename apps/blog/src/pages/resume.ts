import { getPage } from "virtual:pages";
import type { Route } from "../router.js";

function renderResumePage(): string {
  const page = getPage("resume");

  if (!page) {
    return `
      <h1 class="heading-02 mb-4">Resume</h1>
      <div class="post-content reveal">
        <p>Resume coming soon.</p>
      </div>`;
  }

  const styleTag = page.styles ? `<style>${page.styles}</style>` : "";
  return `
    ${styleTag}
    <h1 class="heading-02 mb-2">${page.title || "Resume"}</h1>
    <div class="post-content mt-4">
      ${page.content}
    </div>`;
}

export const resumeRoute: Route = {
  id: "resume",
  meta: {
    title: "Resume",
    description:
      "Final-year Computer Science student (HUST). Java, Spring Boot, SQL, Python. Backend services on Kafka, Redis and PostgreSQL, deployed with Docker and Kubernetes.",
  },
  showProgress: true,
  render: renderResumePage,
};
