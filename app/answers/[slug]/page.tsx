import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";
import pagesData from "../../../data/journalist-answers.json";

// One page per question a journalist put to Hayat Amin since June 2026,
// answered in his own words. Source of truth: data/journalist-answers.json,
// built from the replies he sent. The same records feed /md/answers/{slug}.md
// and the sitemap, so adding a record publishes everywhere at once.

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

const PILLARS: Record<string, string> = {
  finance: "Finance and the CFO seat",
  ai: "AI agents and operations",
  scaling: "Scaling and strategy",
  people: "People, hiring and the future of work",
  marketing: "Marketing, SEO and growth",
  saas: "SaaS and software decisions",
  "ip-legal": "IP, legal and risk",
  founder: "Founder life and careers",
};

const IDENTITY_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function related(page: QPage, n = 5): QPage[] {
  const same = PAGES.filter((p) => p.pillar === page.pillar && p.slug !== page.slug);
  const idx = same.findIndex((p) => p.published > page.published);
  const start = idx < 0 ? 0 : idx;
  const out: QPage[] = [];
  for (let i = 0; i < same.length && out.length < n; i++) {
    out.push(same[(start + i) % same.length]);
  }
  return out;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Params | Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = BY_SLUG[slug];
  if (!page) return {};
  const url = `${SITE}/answers/${page.slug}`;
  const title = `${page.question} Hayat Amin answers`;
  return {
    title,
    description: page.description,
    alternates: {
      canonical: url,
      // meethayat.com serves a Markdown copy of every page at <page>.md
      // (meethayat-fde rewrite); /md/answers/{slug}.md only resolves on the
      // hayat-amin-site origin, so the public alternate is the .md twin.
      types: { "text/markdown": `${url}.md` },
    },
    openGraph: {
      type: "article",
      url,
      title,
      description: page.description,
      publishedTime: page.published,
      modifiedTime: page.modified,
      authors: [`${SITE}/about`],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hayat Amin answers a question put to him by a journalist." }],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: ["/opengraph-image"] },
  };
}

export default async function AnswerPage({ params }: { params: Params | Promise<Params> }) {
  const { slug } = await params;
  const page = BY_SLUG[slug];
  if (!page) notFound();

  const url = `${SITE}/answers/${page.slug}`;
  const pillarLabel = PILLARS[page.pillar] || "Answers";
  const multi = page.answers.length > 1;
  const rel = related(page);

  const answerNode = (a: Answer, i: number) => ({
    "@type": "Answer",
    "@id": `${url}#answer-${i + 1}`,
    text: a.paras.join("\n\n"),
    dateCreated: a.date,
    url: `${url}#answer-${i + 1}`,
    author: { "@id": `${SITE}/#person` },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "QAPage",
        "@id": `${url}#qapage`,
        url,
        name: page.question,
        description: page.description,
        inLanguage: "en",
        datePublished: page.published,
        dateModified: page.modified,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#person` },
        mainEntity: {
          "@type": "Question",
          "@id": `${url}#question`,
          name: page.question,
          text: page.question,
          answerCount: page.answers.length,
          dateCreated: page.published,
          acceptedAnswer: answerNode(page.answers[0], 0),
          ...(multi ? { suggestedAnswer: page.answers.slice(1).map((a, i) => answerNode(a, i + 1)) } : {}),
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: "Hayat Amin",
        url: SITE,
        description: IDENTITY_LINE,
        jobTitle: "Three-time exited CFO and AI operations specialist",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Answers", item: `${SITE}/answers` },
          { "@type": "ListItem", position: 3, name: page.question, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell crumbs={[{ label: "Home", href: "/" }, { label: "Answers", href: "/answers" }, { label: page.question }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">{pillarLabel}</span>
      <h1>{page.question}</h1>
      <p className="op-lede">
        <Link href="/about">Hayat Amin</Link>, a three-time exited CFO and AI operations specialist, answers.
        {" "}
        {multi
          ? `A journalist put this question to him ${page.answers.length} times between ${longDate(page.published)} and ${longDate(page.modified)}. Each reply is below as he sent it.`
          : `He sent this reply to a journalist's request on ${longDate(page.published)}.`}
      </p>

      {page.answers.map((a, i) => (
        <section key={a.date + i} id={`answer-${i + 1}`}>
          {multi && <h2>{i === 0 ? "His answer" : "A second angle"}, {longDate(a.date)}</h2>}
          {a.paras.map((p, j) => (
            <p key={j} style={{ whiteSpace: "pre-line" }}>
              {p}
            </p>
          ))}
        </section>
      ))}

      <section id="who">
        <h2>Who is answering</h2>
        <p>
          {IDENTITY_LINE} He has worked for some of the fastest-growing companies in the world and was part of two
          unicorns worth around $25 billion. His exits include American Express and TripAdvisor. More on the{" "}
          <Link href="/about">about page</Link>.
        </p>
      </section>

      {rel.length > 0 && (
        <section id="related">
          <h2>More answers on {pillarLabel.toLowerCase()}</h2>
          <ul>
            {rel.map((r) => (
              <li key={r.slug}>
                <Link href={`/answers/${r.slug}`}>{r.question}</Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/answers#questions">Every question journalists have put to Hayat</Link>
          </p>
        </section>
      )}

      <div className="op-cta-block">
        <h2>Have a question of your own?</h2>
        <p>One 60-minute call with Hayat. No deck, just the problem on your desk and the operator who has solved it before.</p>
        <Link href="/contact">Book a call →</Link>
      </div>
    </PageShell>
  );
}
