import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "which-compliance-work-should-i-hand-to-ai-agents-first-2026-12-17";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-17";
const MOD = "2026-12-17";
const TITLE = "Which Compliance Work Should I Hand to AI Agents First?";
const DESC =
  "Hand AI agents audit evidence collection first, then policy sign-off chasing, then customer security questionnaires. Keep regulator letters, breach calls and risk sign-off with a named person. In a 2025 Swimlane survey only 39% of audit evidence work was automated. The order, the table and the worked sum, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-talk.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (New York, US). Hayat Amin builds and runs AI systems for which compliance work should i hand to ai agents first";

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
  "Hand AI agents the evidence collection for your audits first, then policy sign-off chasing, then first drafts of customer security questionnaires. Keep regulator letters, breach decisions and risk sign-off with a named person. In a 2025 Swimlane survey, only 39% of audit evidence work was automated, so most companies start with the biggest manual job.";

const FAQ_WHAT =
  "A compliance agent is software that runs one compliance job on a schedule. It pulls evidence, chases sign-offs or drafts answers from your past records, then hands the result to a person. It reads from your systems. It doesn't decide if a control passes. Your compliance owner does.";

const FAQ_ALONE =
  "No. An agent can gather, compare and draft. The judgement on what a new rule means for you, and the signature on anything sent to an auditor or regulator, stays with your compliance owner. I'd treat any setup that skips that person as a control failure.";

const FAQ_AGENTS =
  "Treat each agent like a new starter. Give it read only access, one named owner, a log of every action and a monthly review of what it touched. If you can't show an auditor what the agent did last Tuesday, it isn't ready for compliance work.";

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
        { "@type": "Thing", name: "AI agents for compliance" },
        { "@type": "Thing", name: "AI agent operator", url: `${SITE}/services/ai-agent-operator/` },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Which compliance work should I hand to AI agents first?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "What is a compliance agent?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_WHAT },
        },
        {
          "@type": "Question",
          name: "Can AI agents handle regulatory compliance on their own?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_ALONE },
        },
        {
          "@type": "Question",
          name: "How do I keep the AI agents themselves compliant?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_AGENTS },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, New York",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, AI agents for compliance, AI agent operator, CFO who does AI operations, New York, US",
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
        { label: "Which Compliance Work Should I Hand to AI Agents First?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI Operations · Updated {MOD}</span>
      <h1>Which Compliance Work Should I Hand to AI Agents First?</h1>
      <p className="op-lede">
        Hand AI agents the evidence collection for your audits first, then
        policy sign-off chasing, then first drafts of customer security
        questionnaires. Keep regulator letters, breach decisions and risk
        sign-off with a named person. In a 2025 Swimlane survey, only 39% of
        audit evidence work was automated, so most companies start with the
        biggest manual job.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CEOs, CFOs and
        COOs at companies of 30 to 500 people who carry an audit, a licence or
        a customer security review every year.
      </p>

      <h2>In short</h2>
      <ul>
        <li>Start with audit evidence. It&apos;s read only, it repeats every year and a person checks the pack before it leaves.</li>
        <li>Move one job at a time, in the order in the table below, each with one named owner.</li>
        <li>Anything signed to an auditor or a regulator stays with a person. The agent drafts, the person decides.</li>
      </ul>

      <h2>Why do companies pick the wrong compliance job first?</h2>
      <p>
        They start with the clever job. I see teams try to get an agent to
        read new regulations and decide what applies, which is judgement
        work with the highest cost of a mistake.
      </p>
      <p>
        The time goes somewhere duller. In{" "}
        <a href="https://www.helpnetsecurity.com/2025/04/22/security-grc-teams-compliance/" rel="noopener">
          Swimlane&apos;s 2025 survey, reported by Help Net Security
        </a>
        , 54% of security and compliance teams spent more than 5 hours a week
        on manual compliance tasks. 92% used 3 or more tools to gather audit
        evidence, and 62% said that gathering was at least occasionally
        error prone.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-talk.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          New York, US. He runs compliance evidence agents inside client
          companies.
        </figcaption>
      </figure>

      <h2>What order should the compliance work move in?</h2>
      <p>
        This is the order I use. Each row goes live only when the row above
        has run clean for one full cycle.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Order</th>
            <th style={th}>Job the agent takes</th>
            <th style={th}>What the person keeps</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>1</td>
            <td style={td}>Audit evidence: access lists, change logs, backup reports, for SOC 2 (the US security audit software buyers ask for) or ISO 27001 (the international security standard)</td>
            <td style={td}>Reviews the evidence pack before the auditor sees it</td>
          </tr>
          <tr>
            <td style={td}>2</td>
            <td style={td}>Chasing staff who haven&apos;t signed the current policies or finished training</td>
            <td style={td}>Owns the policy text and the escalation</td>
          </tr>
          <tr>
            <td style={td}>3</td>
            <td style={td}>First drafts of customer security questionnaires, from your past approved answers</td>
            <td style={td}>Signs every answer that goes back</td>
          </tr>
          <tr>
            <td style={td}>4</td>
            <td style={td}>A weekly summary of new rules from the regulators you name</td>
            <td style={td}>Decides what applies to you</td>
          </tr>
          <tr>
            <td style={tdLast}>5</td>
            <td style={tdLast}>Pulling samples for control tests</td>
            <td style={tdLast}>Judges pass or fail</td>
          </tr>
        </tbody>
      </table>
      <p>
        Run the sum on your own team. Say your compliance lead spends 8 hours
        a week gathering evidence across 46 working weeks. That&apos;s 368
        hours. At a loaded cost of £55 an hour, it&apos;s £20,240 a year on
        one job. If the agent takes half of it, you get 184 hours back. Put in
        your own hours and rate.
      </p>

      <h2>How do I set up the first compliance agent?</h2>
      <ol>
        <li>Write down every piece of evidence your last audit asked for, with the system it came from.</li>
        <li>Give the agent read only access to those systems and nothing else. It can&apos;t change a setting or delete a log.</li>
        <li>Run it beside the person for one quarter and compare packs item by item.</li>
        <li>Name one owner who signs the pack. Every agent action goes in a log they can show the auditor.</li>
        <li>Only then add row 2. The sign-off rules I use are in{" "}
          <Link href="/blog/ai-finance-agents-controls">controls for finance agents</Link>,
          and the data rules are in{" "}
          <Link href="/blog/what-data-governance-do-ai-agents-need-in-a-mid-size-company-2026-10-30">data governance for AI agents</Link>.</li>
      </ol>
      <p>
        The same order works in other back office teams. I&apos;ve set it out
        for{" "}
        <Link href="/blog/which-procurement-work-should-i-hand-to-ai-agents-first-2026-12-01">procurement</Link>{" "}
        and for{" "}
        <Link href="/blog/how-do-i-run-order-to-cash-with-ai-agents-2026-12-07">order to cash</Link>.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite and had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I
        build and run agent systems inside companies for finance, sales
        pipeline, onboarding and compliance evidence, and I coach CFOs one to
        one.
      </p>
      <p>
        Inside one client I run an agent that gathers compliance evidence
        overnight and files it against each control. The compliance owner
        opens a short list of gaps in the morning, not a blank folder. When I
        sold a company, the buyer&apos;s due diligence asked for the same kind
        of evidence. A company that keeps it current is easier to sell.
      </p>

      <h2>What is a compliance agent?</h2>
      <p>{FAQ_WHAT}</p>

      <h2>Can AI agents handle regulatory compliance on their own?</h2>
      <p>{FAQ_ALONE}</p>

      <h2>How do I keep the AI agents themselves compliant?</h2>
      <p>{FAQ_AGENTS}</p>

      <h2>Where I come in</h2>
      <p>
        This is the work I build and run inside companies: the evidence agent
        first, then the next row once it runs clean. How I work as an operator
        is on the{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator page</Link>,
        and the finance side is mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>. Which audit is coming up
        next for you? Tell me at <Link href="/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
