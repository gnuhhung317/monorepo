/** Shared route manifest — importable by both browser and Node prerender script. */

import type { Route } from "./router.js";

/**
 * Browser routes use lazy loading — page modules are only fetched on navigation.
 * The prerender script (scripts/prerender.ts) imports pages directly and doesn't use this file.
 *
 * Route metadata (id, meta, showProgress) is eagerly available for nav highlighting and meta tags.
 * The render/setup functions are loaded on-demand via dynamic import().
 */
export const routes: Route[] = [
  {
    id: "home",
    meta: {
      title: "Home",
      description:
        "Final-year CS student building backend and platform systems — Java, Spring Boot, Kafka, Kubernetes.",
    },
    load: () => import("./pages/home.js").then((m) => m.homeRoute),
  },
  {
    id: "blog",
    meta: {
      title: "Blog",
      description: "Notes on backend and platform work — systems I built, what broke, and what I would do differently.",
    },
    load: () => import("./pages/blog.js").then((m) => m.blogRoute),
  },
  {
    id: "portfolio",
    meta: {
      title: "Portfolio",
      description: "Selected work across microservice backends, event-driven systems, and Kubernetes platforms.",
    },
    load: () => import("./pages/portfolio.js").then((m) => m.portfolioRoute),
  },
  {
    id: "photography",
    meta: { title: "Photography", description: "Photos from travels and daily life." },
    load: () => import("./pages/photography.js").then((m) => m.photographyRoute),
  },
  {
    id: "map",
    meta: { title: "Photo Map", description: "Explore photos on a treasure hunt map." },
    load: () => import("./pages/map.js").then((m) => m.mapRoute),
  },
  {
    id: "resume",
    meta: {
      title: "Resume",
      description:
        "Final-year Computer Science student (HUST). Java, Spring Boot, SQL, Python. Backend services on Kafka, Redis and PostgreSQL, deployed with Docker and Kubernetes.",
    },
    showProgress: true,
    load: () => import("./pages/resume.js").then((m) => m.resumeRoute),
  },
  {
    id: "about",
    meta: {
      title: "About",
      description:
        "Final-year Computer Science student at HUST. I build backend services and the Kubernetes/VMware layer underneath them — Java, Spring Boot, Kafka, Docker.",
    },
    load: () => import("./pages/about.js").then((m) => m.aboutRoute),
  },
];
