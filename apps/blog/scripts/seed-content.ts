/**
 * Seed every public page and project row from the CV — idempotent UPSERT.
 * Usage: TURSO_URL=... TURSO_AUTH_TOKEN=... npx tsx scripts/seed-content.ts
 *        TURSO_URL="file:./.dev.db" npx tsx scripts/seed-content.ts   (local)
 */

import { createClient } from "@libsql/client";

const url = process.env.TURSO_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) {
  console.error("Missing TURSO_URL env var");
  process.exit(1);
}

const db = createClient({ url, authToken: authToken || undefined });

const EMAIL = "duchung04st@gmail.com";
const PHONE = "+84 379-544-677";
const GITHUB = "https://github.com/gnuhhung317";
const LINKEDIN = "https://linkedin.com/in/duc-hung-bui";
const TAGLINE = "Final-year CS student building backend and platform systems — Java, Spring Boot, Kafka, Kubernetes.";

function badges(items: string[]): string {
  return [
    '<div class="row gap-1" style="flex-wrap:wrap;">',
    ...items.map((item) => `<ui-badge size="s" emphasis="subtle">${item}</ui-badge>`),
    "</div>",
  ].join("\n");
}

const pages = [
  {
    slug: "home",
    title: "Home",
    description: TAGLINE,
    content: TAGLINE,
  },
  {
    slug: "about",
    title: "About",
    description:
      "Final-year Computer Science student (HUST). Backend services in Java and Spring Boot, and the Kubernetes and VMware platforms they run on.",
    content: `Final-year Computer Science student at HUST. I work on the two layers that a junior profile usually separates: the backend service, and the platform it is deployed onto.

At Viettel-CHT I build internal tooling for multi-vCenter and VMware Cloud Director environments — the automation that turns a Kubernetes or database request into a provisioned, monitored tenant. In my own projects I write Java: Spring Boot microservices, Kafka between them, Keycloak in front of them, Redis where the read path is too hot to go to a database every time.

## What I work with

${badges([
  "Java",
  "Spring Boot",
  "Python",
  "SQL",
  "C/C++",
  "Kafka",
  "Keycloak",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Kubernetes",
  "VMware Cloud Director",
  "NSX-T",
  "Linux",
  "Git",
])}

## Areas of focus

${badges([
  "Microservice backends",
  "Event-driven messaging",
  "Authentication and authorization",
  "API design",
  "Relational schema and query optimisation",
  "Kubernetes as a product (KaaS)",
  "Private-cloud provisioning automation",
])}

## Where I am honestly at

I am a student with internships, not a senior engineer. What I have owned end-to-end are small systems I built myself: a room-rental API that took 2,000+ visitors in its first two weeks, a feed cache that turned a 2s response into 200ms, a 10-service learning platform. At Viettel-CHT I work inside infrastructure I did not design, which is its own education — reading a platform before changing it.

## Get in touch

<div class="row gap-2" style="flex-wrap:wrap;">
<ui-link href="mailto:${EMAIL}" size="s">${EMAIL}</ui-link>
<ui-link href="${GITHUB}" size="s" external>GitHub</ui-link>
<ui-link href="${LINKEDIN}" size="s" external>LinkedIn</ui-link>
</div>
`,
  },
  {
    slug: "resume",
    title: "Bùi Đức Hùng",
    description:
      "Final-year Computer Science student (HUST). Java, Spring Boot, SQL, Python. Backend services on Kafka, Redis and PostgreSQL, deployed with Docker and Kubernetes.",
    content: `<p class="body-01 text-secondary">Backend and platform engineering — final-year Computer Science, HUST</p>

<div class="row gap-2 mt-1" style="flex-wrap:wrap;">
<ui-link href="mailto:${EMAIL}" size="s">${EMAIL}</ui-link>
<ui-link href="tel:+84379544677" size="s">${PHONE}</ui-link>
<ui-link href="${GITHUB}" size="s" external>GitHub</ui-link>
<ui-link href="${LINKEDIN}" size="s" external>LinkedIn</ui-link>
</div>

## Summary

Final-year Computer Science student at HUST with internship experience in enterprise cloud infrastructure and Java backend development. I build REST services in Spring Boot, and the Kubernetes and VMware platforms that run them — provisioning automation, multi-tenant networking, and the caching layers that keep read paths fast.

## Skills

<div class="stack gap-2 reveal">
<div>
<p class="heading-05 mb-1">Languages</p>
${badges(["Java", "Python", "SQL", "C/C++"])}
</div>
<div>
<p class="heading-05 mb-1">Backend</p>
${badges([
  "Spring Boot",
  "RESTful API design",
  "Kafka",
  "Keycloak",
  "Microservices",
  "API Gateway",
  "Swagger / OpenAPI",
  "Agile / Scrum",
])}
</div>
<div>
<p class="heading-05 mb-1">Data and caching</p>
${badges(["MySQL", "PostgreSQL", "Redis", "Schema design", "Query optimisation"])}
</div>
<div>
<p class="heading-05 mb-1">Platform and infrastructure</p>
${badges([
  "Docker",
  "Kubernetes",
  "Tanzu Kubernetes Grid",
  "NSX-T",
  "Avi Load Balancer",
  "VMware Cloud Director",
  "vCenter",
  "Linux",
  "Git",
  "CI/CD",
])}
</div>
</div>

## Experience

### Viettel-CHT — System Owner Intern / Associate

<p class="body-02 text-secondary">July 2025 – Present</p>
<p class="body-02 text-secondary mb-2">Cloud infrastructure arm of Viettel Group, Hanoi. Private and multi-tenant cloud platform work.</p>

Built internal platform tooling across multi-vCenter and VMware Cloud Director estates, and the automation behind Kubernetes-as-a-Service and Database-as-a-Service provisioning.

- Developed platform tools that aggregate and monitor infrastructure data across multi-vCenter and VMware Cloud Director environments, giving one view over estates that were previously read separately
- Built backend integrations and automation workflows inside the VMware Cloud Director ecosystem to support KaaS and DBaaS provisioning requests
- Deployed and evaluated services on Tanzu Kubernetes Grid with NSX-T networking and Avi Load Balancer, automating multi-tenant Kubernetes networking and resource provisioning

<div class="row gap-1 mb-3" style="flex-wrap:wrap;">
<ui-badge size="s" emphasis="subtle">VMware Cloud Director</ui-badge>
<ui-badge size="s" emphasis="subtle">vCenter</ui-badge>
<ui-badge size="s" emphasis="subtle">Tanzu Kubernetes Grid</ui-badge>
<ui-badge size="s" emphasis="subtle">NSX-T</ui-badge>
<ui-badge size="s" emphasis="subtle">Avi Load Balancer</ui-badge>
<ui-badge size="s" emphasis="subtle">Kubernetes</ui-badge>
</div>

### Viettel Digital Talent — Cloud (DevOps training)

<p class="body-02 text-secondary">April 2025 – June 2025</p>

Competitive training track inside Viettel Group focused on DevOps methodology, cloud infrastructure, and CI/CD.

- Completed a curriculum on DevOps practices, cloud infrastructure, and CI/CD pipeline design
- Deployed containerised applications hands-on with Docker and Kubernetes

<div class="row gap-1 mb-3" style="flex-wrap:wrap;">
<ui-badge size="s" emphasis="subtle">Docker</ui-badge>
<ui-badge size="s" emphasis="subtle">Kubernetes</ui-badge>
<ui-badge size="s" emphasis="subtle">CI/CD</ui-badge>
</div>

### TNTech Technology Services JSC — Backend Developer Intern

<p class="body-02 text-secondary">September 2024 – March 2025</p>

Delivered backend modules for client applications in an Agile team.

- Developed RESTful APIs and designed relational schemas for application modules using Java and Spring Boot
- Optimised SQL queries and backend logic, cutting API response times on the data-heavy endpoints
- Worked in Agile/Scrum — daily stand-ups, sprint planning, peer code review against team standards

<div class="row gap-1 mb-3" style="flex-wrap:wrap;">
<ui-badge size="s" emphasis="subtle">Java</ui-badge>
<ui-badge size="s" emphasis="subtle">Spring Boot</ui-badge>
<ui-badge size="s" emphasis="subtle">REST</ui-badge>
<ui-badge size="s" emphasis="subtle">MySQL</ui-badge>
<ui-badge size="s" emphasis="subtle">Git</ui-badge>
</div>

## Projects

<div class="stack gap-2 reveal">
<div>
<p class="heading-05 mb-1"><a href="/project/studyhub" class="inline-link">Studyhub</a></p>
<p class="body-02 text-secondary">Learning-platform backend: 10 Spring Boot microservices behind an API Gateway, Kafka for async messaging, Keycloak for centralised auth, LiveKit for realtime calls, deployed on Kubernetes.</p>
</div>
<div>
<p class="heading-05 mb-1"><a href="/project/tromoixyz" class="inline-link">Tromoixyz</a></p>
<p class="body-02 text-secondary">Room-rental backend on Spring Boot, Redis and PostgreSQL — 2,000+ visitors and 100+ active users in its first two weeks, with a crawl-verify-dedup listing pipeline and LLM-powered recommendations.</p>
</div>
<div>
<p class="heading-05 mb-1"><a href="/project/queryhub" class="inline-link">QueryHub</a></p>
<p class="body-02 text-secondary">Collaborative Q&A backend. Redis caching on the read path took the news feed from 2s to 200ms.</p>
</div>
<div>
<p class="heading-05 mb-1"><a href="/project/smartapt" class="inline-link">SmartApt</a></p>
<p class="body-02 text-secondary">Apartment-management backend: tenant data and recurring billing automation, with Swagger documentation for frontend integration.</p>
</div>
</div>

## Education

### Hanoi University of Science and Technology (HUST)

<p class="body-02 text-secondary">Bachelor of Science in Computer Science — 2022 – 2026 (expected)</p>

- GPA 3.6 / 4.0

## Awards and activities

<div class="stack gap-2 reveal">
<div>
<p class="heading-05 mb-1">First Prize — MUGVN × MongoDB Mini Hackathon 2026</p>
<p class="body-02 text-secondary">MongoDB Vietnam user-group mini hackathon.</p>
</div>
<div>
<p class="heading-05 mb-1">Top 5 (Consolation) — 1C Skills Camp Hackathon, Hanoi 2023</p>
</div>
<div>
<p class="heading-05 mb-1">Volunteer — HUST Volunteer Organisation (VIT)</p>
</div>
</div>

## Interests

Distributed systems and cloud-native infrastructure — and the operational half of engineering, where a service has to survive being deployed, monitored, and one day handed to someone else.
`,
  },
];

const projects = [
  {
    slug: "studyhub",
    title: "Studyhub",
    description:
      "Language-learning platform backend: 10 Spring Boot microservices behind an API Gateway, Kafka messaging, Keycloak auth, LiveKit realtime calls, deployed on Kubernetes.",
    tech: ["Java", "Spring Boot", "Kafka", "Keycloak", "LiveKit", "Kubernetes", "Docker"],
    repo: `${GITHUB}/Studyhub`,
    pinned: 1,
    sort_order: 0,
    body_md: `## Problem

A university project that needed the shape of a real product: a learning platform with live sessions, users, content, and progress tracking — large enough that a single Spring Boot monolith would make ownership and deployment impossible for a student team.

## Architecture

<div class="stack gap-2 reveal">
<div>
<p class="heading-05 mb-1">10 microservices</p>
<p class="body-02 text-secondary mb-2">Spring Boot services split by domain, each with its own schema. No service reaches into another's tables.</p>
</div>
<div>
<p class="heading-05 mb-1">API Gateway</p>
<p class="body-02 text-secondary mb-2">Single entry point handling routing, authentication, and inter-service communication, so clients never learn service topology.</p>
</div>
<div>
<p class="heading-05 mb-1">Kafka</p>
<p class="body-02 text-secondary mb-2">Asynchronous messaging between services for the flows where a caller must not fail because a downstream service is slow.</p>
</div>
<div>
<p class="heading-05 mb-1">Keycloak</p>
<p class="body-02 text-secondary mb-2">Centralised authentication and authorisation across every service — tokens verified rather than credentials re-implemented per service.</p>
</div>
<div>
<p class="heading-05 mb-1">LiveKit</p>
<p class="body-02 text-secondary mb-2">Realtime video and group calling, integrated rather than self-hosted from scratch.</p>
</div>
<div>
<p class="heading-05 mb-1">Docker + Kubernetes</p>
<p class="body-02 text-secondary">Every service containerised, with deployment workflows automated locally and in cloud.</p>
</div>
</div>

## Decisions and trade-offs

- **Ten services for a student project is expensive.** The honest trade: a monolith would have shipped faster. Splitting bought independent deploys and clear ownership inside a team, and cost me the operational overhead of a gateway, a broker, and a centralised IdP — which is exactly the load I wanted to learn to carry.
- **Keycloak over a hand-written auth service.** Writing JWT issuing myself would have been more educational but less defensible; token issuance, refresh, and role mapping are the parts of a backend that hurt users when subtly wrong.
- **Kafka only for asynchronous paths.** Synchronous request/response stayed REST between services where a caller genuinely needs the answer. Making everything event-driven would have added a broker's failure modes to flows that don't benefit.

`,
  },
  {
    slug: "tromoixyz",
    title: "Tromoixyz",
    description:
      "Room-rental platform backend on Spring Boot, Redis and PostgreSQL: 2,000+ visitors and 100+ active users in two weeks, map search, a crawl-and-dedup listing pipeline, and LLM recommendations.",
    tech: ["Java", "Spring Boot", "Redis", "PostgreSQL", "Web crawling", "LLM"],
    repo: `${GITHUB}/tromoi-be`,
    pinned: 1,
    sort_order: 1,
    body_md: `## Problem

Rental listings in Vietnam are scattered and noisy — duplicates, stale posts, vague addresses. A search that returns them all returns nothing useful. The backend had to be the thing that cleans the data, not just store it.

## What I built

- RESTful APIs for core rental operations, user management, and location-based services
- Scale validated in production: **2,000+ visitors and 100+ active users within the first two weeks** of launch
- Map-based search letting users find and filter available rooms by precise geographic location
- An automated crawling and ingestion pipeline pulling from high-reliability sources, with **geolocation verification** and a **deduplication algorithm** that filters spam and duplicate listings before they reach users
- LLM-powered room recommendations and conversational search, so a query in natural language can be answered without the user learning the filter UI

## Architecture

<div class="stack gap-2 reveal">
<div>
<p class="heading-05 mb-1">Service layer</p>
<p class="body-02 text-secondary mb-2">Spring Boot over PostgreSQL for listings, users, and search; Redis for the hot read paths a browse-heavy product generates.</p>
</div>
<div>
<p class="heading-05 mb-1">Ingestion</p>
<p class="body-02 text-secondary mb-2">Crawler → geolocation verification → deduplication → publish. Listings enter through a pipeline, not by hand.</p>
</div>
<div>
<p class="heading-05 mb-1">Search</p>
<p class="body-02 text-secondary">Geographic filtering on the structured path, LLM-driven recommendation and conversational query on the soft path.</p>
</div>
</div>

## Decisions and trade-offs

- **Deduplication at ingestion, not query time.** Cleaning on write makes reads cheap and means the noise is dealt with exactly once; the cost is that a bad rule silently drops real listings, so the pipeline needed verification before publishing.
- **Crawl from few, reliable sources.** Wider crawling would have grown the dataset and the spam with it. Quality of the result set was the product.
- **LLM for recommendation and query understanding, not for truth.** It ranks and interprets; the listing facts come from PostgreSQL. Anything else invents rooms that do not exist.

`,
  },
  {
    slug: "queryhub",
    title: "QueryHub",
    description:
      "Collaborative Q&A platform backend. A Redis read-through cache on the feed path took response time from 2s to 200ms.",
    tech: ["Java", "Spring Boot", "Redis", "MySQL"],
    repo: `${GITHUB}/query-hub-be`,
    pinned: 1,
    sort_order: 2,
    body_md: `## Problem

A knowledge-sharing feed reads the same recent discussion graph over and over for every user who opens it. On MySQL that meant a 2s news feed — slow enough that people treated it as broken.

## What I built

- Core backend architecture for an interactive knowledge-sharing platform
- **Redis caching over frequent data retrieval, improving news feed response time from 2s to 200ms** (10×)
- A collaborative recommendation engine suggesting relevant discussions to users, which is what turned a feed into an engagement loop

## Decisions and trade-offs

- **Cache the feed, not the write path.** The feed is read-heavy and tolerant of being seconds stale; authoring a question or answer still goes to MySQL and invalidates rather than silently serves old content.
- **Redis as an explicit layer, not an accident.** A 10× win only means something if you can say when it stops holding — eviction, invalidation, and what the database costs when the cache is cold are the parts I had to reason about.

`,
  },
  {
    slug: "smartapt",
    title: "SmartApt",
    description:
      "Apartment management backend in Java and Spring Boot: tenant data and recurring billing automation, documented with Swagger for frontend integration.",
    tech: ["Java", "Spring Boot", "Swagger"],
    repo: `${GITHUB}/smart-apt-hub`,
    pinned: 0,
    sort_order: 3,
    body_md: `## Problem

Apartment management is a billing problem disguised as a records problem. Rent recurs on a schedule, tenants change, and manual cycles drift — the system had to make the recurring part automatic and the data trustworthy enough to bill from.

## What I built

- Backend automating tenant data management and recurring billing cycles
- Standardised API documentation with Swagger UI, so frontend integration was a matter of reading the contract instead of asking me

## Decisions and trade-offs

- **Documented API as a deliverable.** On a small team the expensive part of integration is not the code, it is the ambiguity; Swagger made the contract reviewable and kept frontend work off my critical path.

`,
  },
];

console.log(`Seeding ${pages.length} pages...`);

for (const p of pages) {
  await db.execute({
    sql: `INSERT INTO pages (slug, title, content, description, styles, status, updated_at)
          VALUES (?, ?, ?, ?, '', 'published', datetime('now'))
          ON CONFLICT (slug) DO UPDATE SET
            title = excluded.title,
            content = excluded.content,
            description = excluded.description,
            status = excluded.status,
            updated_at = excluded.updated_at`,
    args: [p.slug, p.title, p.content, p.description],
  });
  console.log(`  ✓ page ${p.slug}`);
}

console.log(`\nSeeding ${projects.length} projects...`);

for (const p of projects) {
  await db.execute({
    sql: `INSERT INTO projects (slug, title, description, body_md, tech, url, repo, image, pinned, sort_order, status, published_at)
          VALUES (?, ?, ?, ?, ?, NULL, ?, NULL, ?, ?, 'published', datetime('now'))
          ON CONFLICT (slug) DO UPDATE SET
            title = excluded.title,
            description = excluded.description,
            body_md = excluded.body_md,
            tech = excluded.tech,
            repo = excluded.repo,
            pinned = excluded.pinned,
            sort_order = excluded.sort_order,
            status = excluded.status,
            published_at = excluded.published_at`,
    args: [p.slug, p.title, p.description, p.body_md, JSON.stringify(p.tech), p.repo, p.pinned, p.sort_order],
  });
  console.log(`  ✓ project ${p.slug}`);
}

console.log("\nDone — pages and projects seeded.");
