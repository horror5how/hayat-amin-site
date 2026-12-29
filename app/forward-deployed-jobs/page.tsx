import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../_components/PageShell";
import "../_components/page-shell.css";
import rows from "../../data/fd-count.json";

const SITE = "https://meethayat.com";
const URL = `${SITE}/forward-deployed-jobs`;

type Row = {
  employer: string;
  title: string;
  location: string;
  pay: string;
  url: string;
};
type Employer = {
  name: string;
  live: number | null;
  forward_deployed: number | null;
  product_manager: number | null;
  fdpm: number | null;
};
type Month = {
  label: string;
  month: string;
  read_on: string;
  employers_asked: number;
  employers_read: number;
  missing: string[];
  totals: {
    live: number;
    forward_deployed: number;
    product_manager: number;
    fdpm: number;
  };
  fdpm_employers: number;
  fdpm_by_employer: Record<string, number>;
  palantir: {
    live: number | null;
    forward_deployed: number | null;
    product_manager: number | null;
    deployment_strategist: number | null;
  };
  pay_range: string;
  fdpm_rows: Row[];
  employers: Employer[];
  source: string;
};

const MONTHS = rows as unknown as Month[]; // newest first
const NOW = MONTHS[0];
const PREV = MONTHS[1];
const FIRST = MONTHS[MONTHS.length - 1];

const n = (v: number | null | undefined) =>
  v === null || v === undefined ? "n/a" : v.toLocaleString("en-GB");
const long = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
const move = (a: number | null | undefined, b: number | null | undefined) => {
  if (a === null || a === undefined || b === null || b === undefined) return "";
  const d = b - a;
  if (d === 0) return "no change";
  return d > 0 ? `up ${d}` : `down ${Math.abs(d)}`;
};

const TITLE = `Forward Deployed Job Ads, Counted: ${NOW.month} (${n(
  NOW.totals.forward_deployed
)} live roles at ${NOW.employers_read} employers)`;
const DESC = `On ${long(NOW.read_on)} I read ${n(
  NOW.totals.live
)} live job postings from ${NOW.employers_read} employers' own feeds. ${n(
  NOW.totals.forward_deployed
)} are forward deployed, ${n(NOW.totals.product_manager)} are product roles and ${n(
  NOW.totals.fdpm
)} are forward deployed product managers at ${NOW.fdpm_employers} companies. Palantir has ${n(
  NOW.palantir.live
)} live roles, ${n(NOW.palantir.deployment_strategist)} titled Deployment Strategist and ${n(
  NOW.palantir.product_manager
)} product managers. Counted every month by Hayat Amin, a three-time exited CFO and AI operations specialist.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    siteName: "Hayat Amin",
  },
  twitter: { card: "summary", title: TITLE, description: DESC },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      "@id": `${URL}#dataset`,
      name: "Forward deployed job ads, counted monthly",
      description: DESC,
      url: URL,
      license: "https://creativecommons.org/licenses/by/4.0/",
      creator: {
        "@type": "Person",
        name: "Hayat Amin",
        url: `${SITE}/author/hayat-amin`,
      },
      temporalCoverage: `${FIRST.read_on}/${NOW.read_on}`,
      dateModified: NOW.read_on,
      keywords: [
        "forward deployed engineer jobs",
        "forward deployed product manager",
        "Palantir Deployment Strategist",
        "job ad count",
      ],
      variableMeasured: [
        "live postings",
        "forward deployed postings",
        "product manager postings",
        "forward deployed product manager postings",
      ],
      distribution: MONTHS.map((m) => ({
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: m.source,
        name: `${m.month} count`,
      })),
    },
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: TITLE,
      description: DESC,
      url: URL,
      mainEntityOfPage: URL,
      datePublished: "2026-12-29",
      dateModified: NOW.read_on,
      inLanguage: "en-GB",
      author: {
        "@type": "Person",
        name: "Hayat Amin",
        url: `${SITE}/author/hayat-amin`,
        description:
          "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.",
      },
      publisher: { "@type": "Person", name: "Hayat Amin", url: SITE },
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How many forward deployed jobs are open right now?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `${n(NOW.totals.forward_deployed)} live postings carried forward deployed in the title across ${NOW.employers_read} employers' own job feeds on ${long(
              NOW.read_on
            )}. That is a sample of the companies hiring for the role, not the whole internet, so read it as a floor.`,
          },
        },
        {
          "@type": "Question",
          name: "How many forward deployed product manager jobs exist?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `${n(NOW.totals.fdpm)} on ${long(NOW.read_on)}, at ${NOW.fdpm_employers} companies: ${Object.entries(
              NOW.fdpm_by_employer
            )
              .map(([k, v]) => `${k} (${v})`)
              .join(", ")}. In ${PREV ? PREV.month : "the previous count"} it was ${
              PREV ? n(PREV.totals.fdpm) : "n/a"
            }.`,
          },
        },
        {
          "@type": "Question",
          name: "Does Palantir hire forward deployed product managers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `No. On ${long(NOW.read_on)} Palantir had ${n(NOW.palantir.live)} live roles, ${n(
              NOW.palantir.product_manager
            )} with product manager in the title, and ${n(
              NOW.palantir.deployment_strategist
            )} titled Deployment Strategist, which is the chair that does the job.`,
          },
        },
      ],
    },
  ],
};

export default function Page() {
  const fdByEmployer = [...NOW.employers]
    .filter((e) => e.live !== null)
    .sort((a, b) => (b.forward_deployed ?? 0) - (a.forward_deployed ?? 0));
  const allFdpmEmployers = Array.from(
    new Set(MONTHS.flatMap((m) => Object.keys(m.fdpm_by_employer)))
  ).sort(
    (a, b) =>
      (NOW.fdpm_by_employer[b] ?? 0) - (NOW.fdpm_by_employer[a] ?? 0) ||
      a.localeCompare(b)
  );

  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Forward deployed jobs, counted" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <span className="op-eyebrow">
        Monthly count &middot; Updated {long(NOW.read_on)}
      </span>
      <h1>Forward deployed job ads, counted every month</h1>
      <p className="op-lede">
        On {long(NOW.read_on)} I read {n(NOW.totals.live)} live job postings
        from {NOW.employers_read} employers&apos; own feeds. {n(NOW.totals.forward_deployed)} carry
        forward deployed in the title. {n(NOW.totals.product_manager)} are
        product roles. {n(NOW.totals.fdpm)} are both, at {NOW.fdpm_employers} companies.
        Palantir has {n(NOW.palantir.live)} live roles, {n(NOW.palantir.deployment_strategist)} of
        them titled Deployment Strategist, and {n(NOW.palantir.product_manager)} product managers.
      </p>
      <p>
        I am Hayat Amin. I counted this once, on 20 September 2026, for a piece on{" "}
        <Link href="/blog/what-is-a-forward-deployed-product-manager-2026-09-20">
          what a forward deployed product manager is
        </Link>
        . A writer quoted the number and asked whether I would count again, so
        now I do it every month, same employers, same feeds, same rules. Each
        row below links to the postings so you can check the count yourself.
      </p>

      <h2>The count, month by month</h2>
      <div style={{ overflowX: "auto", margin: "1.5rem 0" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th style={{ padding: "8px 10px" }}>Read on</th>
              <th style={{ padding: "8px 10px" }}>Employers read</th>
              <th style={{ padding: "8px 10px" }}>Live postings</th>
              <th style={{ padding: "8px 10px" }}>Forward deployed</th>
              <th style={{ padding: "8px 10px" }}>Product roles</th>
              <th style={{ padding: "8px 10px" }}>Forward deployed PM</th>
              <th style={{ padding: "8px 10px" }}>Palantir live</th>
              <th style={{ padding: "8px 10px" }}>Palantir Deployment Strategist</th>
              <th style={{ padding: "8px 10px" }}>Palantir PM</th>
              <th style={{ padding: "8px 10px" }}>Published FDPM pay</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((m) => (
              <tr key={m.label} style={{ borderBottom: "1px solid #e3e3e3" }}>
                <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>{long(m.read_on)}</td>
                <td style={{ padding: "8px 10px" }}>
                  {m.employers_read} of {m.employers_asked}
                </td>
                <td style={{ padding: "8px 10px" }}>{n(m.totals.live)}</td>
                <td style={{ padding: "8px 10px" }}>{n(m.totals.forward_deployed)}</td>
                <td style={{ padding: "8px 10px" }}>{n(m.totals.product_manager)}</td>
                <td style={{ padding: "8px 10px" }}>
                  {n(m.totals.fdpm)} at {m.fdpm_employers}
                </td>
                <td style={{ padding: "8px 10px" }}>{n(m.palantir.live)}</td>
                <td style={{ padding: "8px 10px" }}>{n(m.palantir.deployment_strategist)}</td>
                <td style={{ padding: "8px 10px" }}>{n(m.palantir.product_manager)}</td>
                <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>{m.pay_range || "n/a"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {PREV && (
        <>
          <h2>
            What moved between {PREV.month} and {NOW.month}
          </h2>
          <p>
            Forward deployed postings went from {n(PREV.totals.forward_deployed)} to{" "}
            {n(NOW.totals.forward_deployed)}, {move(PREV.totals.forward_deployed, NOW.totals.forward_deployed)}.
            Total live postings across the same employers went from {n(PREV.totals.live)} to{" "}
            {n(NOW.totals.live)}, {move(PREV.totals.live, NOW.totals.live)}. Forward deployed product
            manager roles went the other way, from {n(PREV.totals.fdpm)} at {PREV.fdpm_employers} companies
            to {n(NOW.totals.fdpm)} at {NOW.fdpm_employers}. Palantir&apos;s Deployment Strategist
            postings went from {n(PREV.palantir.deployment_strategist)} to{" "}
            {n(NOW.palantir.deployment_strategist)}, and Palantir still has{" "}
            {n(NOW.palantir.product_manager)} product manager of any kind.
            {NOW.missing.length > 0 &&
              ` ${NOW.missing.join(", ")} no longer publishes a readable feed, so ${
                NOW.month
              } reads ${NOW.employers_read} employers rather than ${NOW.employers_asked}.`}
          </p>
          <div style={{ overflowX: "auto", margin: "1.5rem 0" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: "640px", fontSize: "0.95rem" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
                  <th style={{ padding: "8px 10px" }}>Forward deployed PM postings</th>
                  <th style={{ padding: "8px 10px" }}>{PREV.month}</th>
                  <th style={{ padding: "8px 10px" }}>{NOW.month}</th>
                </tr>
              </thead>
              <tbody>
                {allFdpmEmployers.map((name) => (
                  <tr key={name} style={{ borderBottom: "1px solid #e3e3e3" }}>
                    <td style={{ padding: "8px 10px" }}>{name}</td>
                    <td style={{ padding: "8px 10px" }}>{PREV.fdpm_by_employer[name] ?? 0}</td>
                    <td style={{ padding: "8px 10px" }}>{NOW.fdpm_by_employer[name] ?? 0}</td>
                  </tr>
                ))}
                <tr style={{ fontWeight: 600 }}>
                  <td style={{ padding: "8px 10px" }}>Total</td>
                  <td style={{ padding: "8px 10px" }}>{n(PREV.totals.fdpm)}</td>
                  <td style={{ padding: "8px 10px" }}>{n(NOW.totals.fdpm)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}

      <h2>
        Every forward deployed product manager posting, {NOW.month}
      </h2>
      <p>
        {n(NOW.totals.fdpm)} postings carried both forward deployed and product manager or
        product management in the title. Pay is what the employer printed in the
        posting, nothing inferred. Where a posting prints no number, the cell says so.
      </p>
      <div style={{ overflowX: "auto", margin: "1.5rem 0" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th style={{ padding: "8px 10px" }}>Employer</th>
              <th style={{ padding: "8px 10px" }}>Title</th>
              <th style={{ padding: "8px 10px" }}>Location</th>
              <th style={{ padding: "8px 10px" }}>Published pay</th>
            </tr>
          </thead>
          <tbody>
            {NOW.fdpm_rows.map((r) => (
              <tr key={r.url} style={{ borderBottom: "1px solid #e3e3e3" }}>
                <td style={{ padding: "8px 10px" }}>{r.employer}</td>
                <td style={{ padding: "8px 10px" }}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.title}
                  </a>
                </td>
                <td style={{ padding: "8px 10px" }}>{r.location}</td>
                <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>
                  {r.pay || "not published"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Who is hiring forward deployed people, {NOW.month}</h2>
      <p>
        Every employer in the sample, ranked by how many live postings carry
        forward deployed in the title. The product column counts any title with
        product manager or product management in it, forward deployed or not.
      </p>
      <div style={{ overflowX: "auto", margin: "1.5rem 0" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: "720px", fontSize: "0.95rem" }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "2px solid #ccc" }}>
              <th style={{ padding: "8px 10px" }}>Employer</th>
              <th style={{ padding: "8px 10px" }}>Live postings</th>
              <th style={{ padding: "8px 10px" }}>Forward deployed</th>
              <th style={{ padding: "8px 10px" }}>Product roles</th>
              <th style={{ padding: "8px 10px" }}>Both</th>
            </tr>
          </thead>
          <tbody>
            {fdByEmployer.map((e) => (
              <tr key={e.name} style={{ borderBottom: "1px solid #e3e3e3" }}>
                <td style={{ padding: "8px 10px" }}>{e.name}</td>
                <td style={{ padding: "8px 10px" }}>{n(e.live)}</td>
                <td style={{ padding: "8px 10px" }}>{n(e.forward_deployed)}</td>
                <td style={{ padding: "8px 10px" }}>{n(e.product_manager)}</td>
                <td style={{ padding: "8px 10px" }}>{n(e.fdpm)}</td>
              </tr>
            ))}
            {NOW.missing.map((name) => (
              <tr key={name} style={{ borderBottom: "1px solid #e3e3e3", opacity: 0.6 }}>
                <td style={{ padding: "8px 10px" }}>{name}</td>
                <td style={{ padding: "8px 10px" }} colSpan={4}>
                  feed not readable this month
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How I count</h2>
      <p>
        The numbers come from the employers&apos; own job feeds, the public
        lists their applicant tracking systems publish on Greenhouse, Ashby and
        Lever. Not a jobs aggregator, not LinkedIn, not anybody&apos;s summary.
        I read every live title on the day shown and apply four rules:
      </p>
      <ul>
        <li>
          Forward deployed: the title contains &quot;forward deployed&quot; or
          &quot;forward-deployed&quot;.
        </li>
        <li>
          Product role: the title contains &quot;product manager&quot; or
          &quot;product management&quot;.
        </li>
        <li>Forward deployed product manager: the title passes both rules.</li>
        <li>
          Palantir Deployment Strategist: a Palantir title containing
          &quot;deployment strategist&quot;.
        </li>
      </ul>
      <p>
        The {FIRST.employers_asked} employers are Palantir, OpenAI, Anthropic, Ode with
        Anthropic, Cresta, Scale AI, Glean, Sierra, Harvey, Decagon, Databricks,
        Datadog, Ramp, Cohere, Abridge, Baseten, ElevenLabs, Sardine, Notion,
        Cursor, Zip, Vannevar Labs, Writer, Perplexity, Cognition, Fireworks AI,
        LangChain, Samsara and Dataiku, the same set as the September count. It
        is a sample of the companies hiring forward deployed people, not a
        census, so every number here is a floor. An employer whose feed stops
        answering stays in the list and is marked as unread for that month
        rather than quietly dropped. The raw file for each month, with every
        posting URL, is linked in the page data so anyone can rerun the sums.
      </p>
      <p>
        If you quote a number, please quote the date next to it. These feeds
        move every day and the next count will be different.
      </p>

      <h2>Frequently asked</h2>
      <h3>How many forward deployed jobs are open right now?</h3>
      <p>
        {n(NOW.totals.forward_deployed)} across {NOW.employers_read} employers on {long(NOW.read_on)}. The
        biggest hirers were {fdByEmployer.slice(0, 3).map((e) => `${e.name} (${n(e.forward_deployed)})`).join(", ")}.
      </p>
      <h3>How many forward deployed product manager jobs exist?</h3>
      <p>
        {n(NOW.totals.fdpm)}, at {NOW.fdpm_employers} companies:{" "}
        {Object.entries(NOW.fdpm_by_employer)
          .map(([k, v]) => `${k} (${v})`)
          .join(", ")}
        . {PREV ? `In ${PREV.month} it was ${n(PREV.totals.fdpm)} at ${PREV.fdpm_employers}.` : ""}
      </p>
      <h3>Does Palantir hire forward deployed product managers?</h3>
      <p>
        No. Palantir had {n(NOW.palantir.live)} live roles on {long(NOW.read_on)}, none with
        product manager in the title. The chair that does the job is called
        Deployment Strategist, and there were {n(NOW.palantir.deployment_strategist)} of those.
      </p>

      <div className="op-cta-block">
        <p>
          <strong>Hayat Amin</strong> is a three-time exited CFO and AI
          operations specialist, based between London, New York and Dubai. He
          does forward deployed work himself inside finance and operations
          teams. <Link href="/author/hayat-amin">More about Hayat</Link> or{" "}
          <Link href="/contact">book a call</Link>.
        </p>
      </div>
    </PageShell>
  );
}
