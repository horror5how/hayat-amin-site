import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "can-a-cfo-build-ai-agents-without-coding-2026-12-12";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-12";
const MOD = "2026-12-12";
const TITLE = "Can a CFO Build AI Agents Without Coding?";
const DESC =
  "Yes. A CFO can build the first 3 finance agents without code, on a $25 a month Claude Team seat or Copilot Studio at $200 a month, if each one reads data and drafts work a person approves. Code comes in when an agent posts to the ledger or runs overnight. By Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portrait-white-back-ground.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (Dubai, UAE). Hayat Amin builds and runs AI systems for can a cfo build ai agents without coding";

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
  "Yes. A CFO can build the first 3 finance agents without writing code, on a Claude Team seat at $25 a month or Microsoft Copilot Studio at $200 a month, as long as each agent reads data and drafts work that a person approves. Code comes in when an agent has to post to the ledger, move money or run overnight on its own.";

const FAQ_ANYONE =
  "Yes, if the agent reads and drafts. Tools like Claude projects and Copilot Studio let you write the instructions in plain English and attach files. You stop needing code at the point of judgement and start needing it at the point of connection, when the agent has to log in to systems on its own.";

const FAQ_TOOL =
  "Use the one your company already signs in to. If you're on Microsoft 365, start in Copilot Studio. If not, a Claude Team workspace is the quickest start I've found. The tool matters less than the one page job description you give it.";

const FAQ_PYTHON =
  "No. I'd rather a CFO spent 10 hours learning to write a clear job description for an agent than 10 hours on Python. Learn to read a simple script so you can check what an engineer built. Leave the writing of it to them.";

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
        { "@type": "Thing", name: "No code AI agents for finance" },
        { "@type": "Thing", name: "AI training for CFOs" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Can a CFO build AI agents without coding?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Can I build AI agents without coding?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_ANYONE },
        },
        {
          "@type": "Question",
          name: "What is the best no code AI agent tool for a finance team?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_TOOL },
        },
        {
          "@type": "Question",
          name: "Does a CFO need to learn Python to use AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_PYTHON },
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
      keywords: "Hayat Amin, no code AI agents, AI for CFOs, AI coach for CFOs, CFO who does AI operations, Dubai, UAE",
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
        { label: "Can a CFO Build AI Agents Without Coding?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>Can a CFO Build AI Agents Without Coding?</h1>
      <p className="op-lede">
        Yes. A CFO can build the first 3 finance agents without writing code,
        on a Claude Team seat at $25 a month or Microsoft Copilot Studio at
        $200 a month, as long as each agent reads data and drafts work that a
        person approves. Code comes in when an agent has to post to the
        ledger, move money or run overnight on its own.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CFOs and
        finance leads at companies of 30 to 500 people who want to build
        their own agents before they hire anyone to do it.
      </p>

      <h2>In short</h2>
      <ul>
        <li>Agents that read and draft need no code. Agents that post, pay or run unattended do.</li>
        <li>The skill that matters is a one page job description for the agent, not Python.</li>
        <li>Test each agent on last month&apos;s work for 2 weeks and go live at 95% agreement with your team.</li>
      </ul>

      <h2>Why do CFOs think they can&apos;t build agents?</h2>
      <p>
        Most CFOs have used a chatbot and stopped there. A{" "}
        <a href="https://www.cpapracticeadvisor.com/2025/11/18/gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025/173371/" rel="noopener">
          Gartner survey of 183 finance leaders
        </a>{" "}
        found 59% of finance functions used AI in 2025, up from 58% the year
        before. The top use was knowledge management at 49%, so most of that
        is people asking questions.
      </p>
      <p>
        The mistake I see is waiting for IT. A CFO hears &quot;agent&quot;,
        assumes an engineering project, and books it for next year. Meanwhile
        the controller spends another 12 month ends matching the bank by hand.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portrait-white-back-ground.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          Dubai, UAE. He has CFOs write the agent&apos;s job on one page
          before they open any tool.
        </figcaption>
      </figure>

      <h2>What can a CFO build without code, and what needs it?</h2>
      <p>
        The line is simple. If a person reads the output before anything
        happens, you can build it yourself. If the agent acts on its own, you
        need code and someone who can maintain it.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Agent</th>
            <th style={th}>No code?</th>
            <th style={th}>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Variance commentary draft</td>
            <td style={td}>Yes</td>
            <td style={td}>Reads an export, writes a draft you edit</td>
          </tr>
          <tr>
            <td style={td}>Board pack first draft</td>
            <td style={td}>Yes</td>
            <td style={td}>Reads last pack and this month&apos;s numbers</td>
          </tr>
          <tr>
            <td style={td}>Contract and invoice reader</td>
            <td style={td}>Yes</td>
            <td style={td}>Pulls terms into a table a person checks</td>
          </tr>
          <tr>
            <td style={td}>Overnight bank match</td>
            <td style={td}>No</td>
            <td style={td}>Logs in to bank and ledger with no one there</td>
          </tr>
          <tr>
            <td style={tdLast}>Posting journals or paying suppliers</td>
            <td style={tdLast}>No</td>
            <td style={tdLast}>Writes to the books, needs controls and a log</td>
          </tr>
        </tbody>
      </table>
      <p>
        Run the sum before you start. Say your team spends 2 days a month
        writing variance commentary. At a loaded cost of £500 a day, that&apos;s
        £12,000 a year. A{" "}
        <a href="https://claude.com/pricing" rel="noopener">Claude Team seat</a>{" "}
        is $25 a month billed monthly, and{" "}
        <a href="https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio" rel="noopener">
          Copilot Studio
        </a>{" "}
        is $200 a month for 25,000 credits. Put your own day count and day
        rate in.
      </p>

      <h2>How do I build my first agent without code?</h2>
      <p>I use 4 steps, and the first one takes about an hour.</p>
      <ol>
        <li>Write the job on one page: what goes in, the rules, what comes out and who checks it. If you can&apos;t write it, the agent can&apos;t do it.</li>
        <li>Pick the tool your company already signs in to. Give it read only data: exports, last month&apos;s pack, the chart of accounts. Never a ledger login that can post.</li>
        <li>Run it on last month for 2 weeks, beside the team. Count how often its draft matches what they did. Go live at 95%.</li>
        <li>Name one owner, usually the controller, who reads every output for the first 30 days and keeps the one page up to date.</li>
      </ol>
      <p>
        My full order of what to build is in{" "}
        <Link href="/blog/ai-agents-for-finance">the first five finance agents</Link>,
        and the sign off rules are in{" "}
        <Link href="/blog/ai-finance-agents-controls">controls for finance agents</Link>.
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
        In coaching, I have the CFO build the variance commentary agent
        themselves in the first session, with no code. Once they&apos;ve seen
        it draft their own month, the overnight agents stop sounding like an
        IT project. Those are the ones I build in code, like the bank match
        that&apos;s done before the team logs in.
      </p>

      <h2>Can I build AI agents without coding?</h2>
      <p>{FAQ_ANYONE}</p>

      <h2>What is the best no code AI agent tool for a finance team?</h2>
      <p>{FAQ_TOOL}</p>

      <h2>Does a CFO need to learn Python to use AI?</h2>
      <p>{FAQ_PYTHON}</p>

      <h2>Where I come in</h2>
      <p>
        I teach CFOs to build the no code agents and I build the coded ones
        inside their companies. The finance agents are mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the role looks like
        is at <Link href="/ai-native-cfo">the AI-native CFO</Link>, and one to
        one coaching is at <Link href="/coach">the coach page</Link>. Which
        report would you hand to an agent first? Tell me at{" "}
        <Link href="/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
