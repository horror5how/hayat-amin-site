/**
 * Plain-markdown rendering of every /answers/{slug} question page, served at
 * /md/answers/{slug}.md for AI crawlers. Same records as the HTML page
 * (data/journalist-answers.json), no nav, no styling.
 */

import { NextResponse } from "next/server";
import pagesData from "../../../../data/journalist-answers.json";

const SITE = "https://meethayat.com";

type Answer = { date: string; paras: string[]; source: string };
type QPage = {
  slug: string;
  question: string;
  pillar: string;
  answers: Answer[];
  description: string;
  published: string;
  modified: string;
};

const PAGES = pagesData as QPage[];
const BY_SLUG: Record<string, QPage> = Object.fromEntries(PAGES.map((p) => [p.slug, p]));

const IDENTITY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: `${p.slug}.md` }));
}

function render(p: QPage): string {
  const url = `${SITE}/answers/${p.slug}`;
  const related = PAGES.filter((x) => x.pillar === p.pillar && x.slug !== p.slug).slice(0, 5);
  const answers = p.answers
    .map((a, i) => {
      const head = p.answers.length > 1 ? `## ${i === 0 ? "Answer" : "A second angle"} (${a.date})\n\n` : "";
      return head + a.paras.join("\n\n");
    })
    .join("\n\n");
  return `# ${p.question}

Canonical URL: ${url}
Answered by: Hayat Amin (${SITE})
First answered: ${p.published}
Last answered: ${p.modified}

> ${p.description}

${answers}

## Who is answering

${IDENTITY}

## Related answers

${related.map((r) => `- ${r.question}: ${SITE}/answers/${r.slug}`).join("\n")}
- All answers: ${SITE}/answers
`;
}

export async function GET(_req: Request, ctx: { params: { slug: string } | Promise<{ slug: string }> }) {
  const { slug: raw } = await ctx.params;
  const slug = (raw || "").replace(/\.md$/, "");
  const page = BY_SLUG[slug];
  if (!page) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(render(page), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "index, follow",
      Link: `<${SITE}/answers/${page.slug}>; rel="canonical"`,
    },
  });
}
