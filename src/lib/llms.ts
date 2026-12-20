// Plain-text summaries for AI assistants (https://llmstxt.org): /llms.txt is the
// short index, /llms-full.txt has every feature, plan and answer inline. Both are
// built from the same data as the pages, so they never drift from the site.
import { competitors } from "./competitors";
import { features } from "./features";
import { CURRENCY, SITE_DESCRIPTION, SITE_NAME, SITE_URL, faq, links, plans } from "./site";

const url = (path: string) => `${SITE_URL}${path}`;

const summary = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a no-code user onboarding and digital adoption platform for web apps (SaaS). Teams add one script to their app, then build product tours, onboarding checklists, announcements and banners, hotspots, in-app surveys (NPS), a resource center with a knowledge base, and inline cards — without a code release. The visual builder opens directly on the customer's own app; no browser extension is needed.

Key facts:
- Works with any web app: React, Next.js, Angular, Vue or plain HTML, including single-page-app routing.
- Targeting by page (and/or rules), user attributes, company, language, events, element clicks, schedule and frequency.
- Analytics: views, completions, drop-off per step, goals with lift versus users who did not see a guide, active users, session replay.
- Localization: guides in many languages, one-click AI translation, English fallback.
- Security: identity verification with HMAC-SHA256, masked session replay, optional self-hosting (Docker + Postgres).
- Migration: built-in importer for UserGuiding guides, checklists and product updates; help articles from UserGuiding, Zendesk or Intercom.
- Pricing: free plan available; paid and self-hosted plans (see Pricing).

${SITE_NAME} is an alternative to user onboarding and digital adoption tools such as ${competitors.map((c) => c.name).join(", ")}. It offers a builder that runs on the customer's own app without a browser extension, goal analytics, one-click AI translation, and self-hosting.`;

export function llmsTxt() {
  return `${summary}

## Features
${features.map((f) => `- [${f.name}](${url(`/features/${f.slug}/`)}): ${f.summary}`).join("\n")}

## Product
- [Home](${url("/")}): overview of every feature, targeting, analytics and FAQ
- [All features](${url("/features/")})
- [Pricing](${url("/pricing/")}): Free, Growth and Self-hosted plans
- [Self-hosted](${url("/self-hosted/")}): run it on your own servers with Docker Compose and your own Postgres
- [Alternatives](${url("/compare/")}): how ${SITE_NAME} compares with other onboarding tools
${competitors.map((c) => `- [${c.name} alternative](${url(`/compare/${c.slug}/`)}): ${c.angle}`).join("\n")}

## Docs
- [Documentation](${links.docs})
- [Install the snippet](${links.install})
- [Quick start](${links.quickStart})
- [Import from UserGuiding](${links.importUserGuiding})

## Optional
- [Full text for AI assistants](${url("/llms-full.txt")}): every feature, plan and FAQ answer in one file
`;
}

export function llmsFullTxt() {
  const price = (n: number | null) => (n === null ? "custom pricing" : n === 0 ? "free" : `${CURRENCY}${n}/month`);
  return `${summary}

## Features
${features
  .map(
    (f) => `### ${f.name}
URL: ${url(`/features/${f.slug}/`)}

${f.intro}

${f.points.map((p) => `- ${p.title}: ${p.text}`).join("\n")}

Common uses: ${f.useCases.join("; ")}.

${f.faq.map((q) => `Q: ${q.q}\nA: ${q.a}`).join("\n\n")}`,
  )
  .join("\n\n")}

## Pricing
URL: ${url("/pricing/")}

${plans
  .map(
    (p) => `### ${p.name} — ${price(p.monthly)}${p.yearlyPerMonth && p.yearlyPerMonth !== p.monthly ? ` (${price(p.yearlyPerMonth)} billed yearly)` : ""}
${p.blurb}
${p.features.map((x) => `- ${x}`).join("\n")}`,
  )
  .join("\n\n")}

## FAQ
${faq.map((q) => `Q: ${q.q}\nA: ${q.a}`).join("\n\n")}
`;
}
