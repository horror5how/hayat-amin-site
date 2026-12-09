import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-much-data-does-my-company-need-before-ai-agents-are-useful-2026-12-09";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-09";
const MOD = "2026-12-09";
const TITLE = "How Much Data Does My Company Need Before AI Agents Are Useful?";
const DESC =
  "Most companies with 30 or more staff already have enough data for AI agents. An agent reads your records, it doesn't train on them, so you need 3 to 6 months of history for one process and the outcome written down. Thresholds by process and a worked sum, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portrait-dubai-4.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (Dubai, UAE). Hayat Amin builds and runs AI systems for how much data does my company need before ai agents are useful";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESC,
    images: [
      {
        url: PORTRAIT,
        width: 1400,
        height: 1400,
        alt: PORTRAIT_ALT,
      }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: PORTRAIT, alt: PORTRAIT_ALT }],
  },
};

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const LEAD_ANSWER =
  "Most companies with 30 or more staff already have enough data for AI agents, because an agent reads your records to do the work and doesn't need to be trained on them. For one process, you need 3 to 6 months of history, at least 50 past cases with the outcome written down, and one page of rules.";

const FAQ_SMALL =
  "Yes, for most processes. An agent that matches bank lines or codes invoices works from your rules and your recent history, not from millions of rows. A company posting 300 invoices a month has 1,800 examples after 6 months, which is plenty. Small data only hurts forecasting, where you need 24 months.";

const FAQ_TRAIN =
  "No. I don't start any agent build by training a model. The agent uses a general model like Claude and reads your ledger, CRM and policy pages when it runs. Training only makes sense once you have thousands of clean, labelled cases and a job the general model gets wrong.";

const FAQ_FORECAST =
  "I want 24 months of monthly actuals before an agent drafts a forecast, so it has seen every month twice and can spot the seasonal pattern. With 12 months it can still roll the forecast forward, but a person sets the seasonal shape by hand.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: TITLE,
      description: DESC,
      url: URL,
      inLanguage: "en",
      datePublished: PUB,
      dateModified: MOD,
      image: [{ "@id": `${URL}#portrait` }],
      author: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      mainEntityOfPage: URL,
      about: [
        { "@type": "Thing", name: "Data requirements for AI agents" },
        { "@type": "Thing", name: "Company data strategy" },
        { "@type": "Thing", name: "IP and data strategy", url: `${SITE}/services/ip-strategy/` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How much data does my company need before AI agents are useful?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Is a small company's data enough for AI agents?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_SMALL },
        },
        {
          "@type": "Question",
          name: "Do I need to train my own AI model on company data?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_TRAIN },
        },
        {
          "@type": "Question",
          name: "How much historical data do I need for AI forecasting?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_FORECAST },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, Dubai",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, company data, AI agents, data strategy, AI operator, CFO who does AI operations, Dubai, UAE",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: TITLE, item: URL }],
    }],
};

const th = { textAlign: "left" as const, borderBottom: "1px solid rgba(128,128,128,0.4)", padding: "0.5rem 0.4rem" };
const td = { padding: "0.5rem 0.4rem", borderBottom: "1px solid rgba(128,128,128,0.15)" };
const tdLast = { ...td, borderBottom: "none" };

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "How Much Data Does My Company Need Before AI Agents Are Useful?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Data strategy · Updated {MOD}</span>
      <h1>How Much Data Does My Company Need Before AI Agents Are Useful?</h1>
      <p className="op-lede">
        Most companies with 30 or more staff already have enough data for AI
        agents, because an agent reads your records to do the work and
        doesn&apos;t need to be trained on them. For one process, you need 3
        to 6 months of history, at least 50 past cases with the outcome
        written down, and one page of rules.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CEOs and CFOs
        of funded companies who&apos;ve been told to &quot;sort the data
        first&quot; and want to know how much is enough.
      </p>

      <h2>In short</h2>
      <ul>
        <li>An agent reads your records when it runs. Training a model is a different job and most companies never need it.</li>
        <li>Count cases, not rows. 50 past cases with the outcome recorded is my floor for one process.</li>
        <li>Forecasting is the exception. It needs 24 months of monthly actuals.</li>
      </ul>

      <h2>Why do companies think they need far more data than they do?</h2>
      <p>
        Most CEOs I meet picture AI the way it was sold 10 years ago: a model
        trained on millions of rows. They start a data warehouse project,
        it runs for 9 to 12 months, and no agent ships in that time. The
        budget goes on plumbing before anyone has named the first job.
      </p>
      <p>
        An agent built on a general model like Claude already knows how to
        read an invoice or a contract. It doesn&apos;t know your
        rules or your past decisions. That&apos;s a much smaller amount of
        data, and you have most of it already in the ledger, the CRM and the
        inbox.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portrait-dubai-4.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          Dubai, UAE. He counts past cases before he builds an agent.
        </figcaption>
      </figure>

      <h2>How much data does each agent need?</h2>
      <p>
        50 cases is my floor for any process, and some need more. These are
        the amounts I want before an agent runs on its own with a person
        checking a sample. Below them, it drafts and a person approves every
        case.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Process</th>
            <th style={th}>What the agent reads</th>
            <th style={th}>My minimum</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Bank matching</td>
            <td style={td}>Bank lines and ledger postings</td>
            <td style={td}>3 months</td>
          </tr>
          <tr>
            <td style={td}>Invoice coding (accounts payable)</td>
            <td style={td}>Coded invoices and the chart of accounts</td>
            <td style={td}>300 coded invoices</td>
          </tr>
          <tr>
            <td style={td}>Customer support replies</td>
            <td style={td}>Past tickets with the answer sent, policy pages</td>
            <td style={td}>200 tickets</td>
          </tr>
          <tr>
            <td style={td}>Sales pipeline research</td>
            <td style={td}>CRM deals with won or lost and the reason</td>
            <td style={td}>12 months of closed deals</td>
          </tr>
          <tr>
            <td style={td}>Month end commentary</td>
            <td style={td}>Past board packs with commentary</td>
            <td style={td}>6 month end packs</td>
          </tr>
          <tr>
            <td style={tdLast}>Cash and revenue forecasting</td>
            <td style={tdLast}>Monthly actuals</td>
            <td style={tdLast}>24 months</td>
          </tr>
        </tbody>
      </table>

      <h2>How do I check if my data is enough?</h2>
      <p>
        Run this sum on one process. Take how often it happens each month
        and multiply by 6. That&apos;s your case count.
      </p>
      <p>
        A team that codes 300 invoices a month has 1,800 cases after 6
        months, so it clears the bar 6 times over. A contract review that
        happens 8 times a month has 48 cases, just under my floor of 50. That
        agent drafts and a lawyer approves every one until the count passes
        50.
      </p>
      <p>
        Then check 3 things on a sample of 20 cases. Is the outcome recorded,
        so you can see what the right answer was? Is the reason written
        anywhere, even in an email? Is there one person who can say
        &quot;that&apos;s right&quot; or &quot;that&apos;s wrong&quot;? If
        under 15 of the 20 pass, fix the recording for 4 to 6 weeks before
        you build. That gap is the slow part, which I covered in{" "}
        <Link href="/blog/how-do-i-get-my-companys-data-ready-for-ai-agents-2026-08-25">
          getting company data ready for AI agents
        </Link>
        .
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite and had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I
        build and run agent systems inside companies for finance, sales
        pipeline, onboarding and compliance evidence, and I coach CFOs one
        to one.
      </p>
      <p>
        Inside one client I run, the cash agent posts a live runway figure
        every morning from the bank feed and the ledger the company already
        had. The pipeline research agent works
        overnight from the CRM the sales team already kept. Neither needed a
        data project first. Both needed someone to write down what a right
        answer looks like.
      </p>

      <h2>Is a small company&apos;s data enough for AI agents?</h2>
      <p>{FAQ_SMALL}</p>

      <h2>Do I need to train my own AI model on company data?</h2>
      <p>{FAQ_TRAIN}</p>

      <h2>How much historical data do I need for AI forecasting?</h2>
      <p>{FAQ_FORECAST}</p>

      <h2>Where I come in</h2>
      <p>
        This is the work I do inside companies. In the first 2 weeks I count
        the cases for your top 5 processes, tell you which ones can have an
        agent now and which need 6 weeks of better recording, and set the
        access rules from my{" "}
        <Link href="/blog/what-data-governance-do-ai-agents-need-in-a-mid-size-company-2026-10-30">
          data governance checklist
        </Link>
        . My work on valuing and protecting company data is on the{" "}
        <Link href="/services/ip-strategy/">IP and data strategy</Link> page,
        and the finance side is mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>. Which process in your
        company runs more than 50 times a month? Start at{" "}
        <Link href="/">meethayat.com</Link> and tell me.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
