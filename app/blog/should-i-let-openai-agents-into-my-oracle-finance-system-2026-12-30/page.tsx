import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "should-i-let-openai-agents-into-my-oracle-finance-system-2026-12-30";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-30";
const MOD = "2026-12-30";
const TITLE = "Should I Let OpenAI Agents Into My Oracle Finance System?";
const DESC =
  "Yes, with read only access first and one job at a time. Cognizant now sells OpenAI agents for Oracle finance, but has published no price or customer results. The three routes in, a worked savings sum and the checks to run before an agent can post, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-alt-coffeeshop-v2.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (Dubai, UAE). Hayat Amin builds and runs AI systems for should i let openai agents into my oracle finance system";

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
  "Yes, but start with read only access and one finance job, and keep every posting and payment behind a named person. Check what your Oracle licence already includes before you buy. Cognizant launched OpenAI agents for five Oracle finance functions on 21 December 2026, with no published price or customer results.";

const FAQ_NETSUITE =
  "Yes. Oracle's NetSuite AI Connector Service supports ChatGPT and Claude, and Oracle doesn't charge for it. You may need a paid plan with the AI provider. Some ChatGPT plans also need Developer Mode switched on. The agent sees only what your NetSuite role can see.";

const FAQ_FREE =
  "Oracle says the agents built into Fusion Applications come at no additional cost. That covers payables, ledger, planning and payments agents announced in October 2025. Ask your account manager which ones are live in your release, and get the answer in writing.";

const FAQ_JOURNALS =
  "Yes. Oracle says its Ledger Agent can create adjustment journals. I'd let an agent draft a journal and stop there. A person who didn't ask for the entry should approve it, the same rule you'd apply to a new accountant.";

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
        { "@type": "Thing", name: "AI agents in Oracle finance" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` },
        { "@type": "Thing", name: "AI-native CFO", url: `${SITE}/ai-native-cfo` },
        { "@type": "Thing", name: "AI coach for CFOs", url: `${SITE}/coach` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Should I let OpenAI agents into my Oracle finance system?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Can ChatGPT connect to NetSuite?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_NETSUITE },
        },
        {
          "@type": "Question",
          name: "Are Oracle's own AI agents free?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_FREE },
        },
        {
          "@type": "Question",
          name: "Can an AI agent post journals in Oracle?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_JOURNALS },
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
      keywords: "Hayat Amin, AI agents in Oracle finance, AI coach for CFOs, CFO who does AI operations, Dubai, UAE",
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
        { label: TITLE }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>Should I Let OpenAI Agents Into My Oracle Finance System?</h1>
      <p className="op-lede">{LEAD_ANSWER}</p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CFOs at
        companies of 30 to 500 people who run finance on Oracle Fusion or
        NetSuite, which Oracle owns.
      </p>

      <h2>In short</h2>
      <ul>
        <li>Oracle says the agents inside Fusion cost nothing extra, and its NetSuite connector is free too.</li>
        <li>NetSuite blocks AI tools from running under an Administrator role. Copy that rule on every finance system you own.</li>
        <li>Cognizant&apos;s new offering has no public price and no named customer results yet, so ask for both.</li>
      </ul>

      <h2>What did Cognizant and OpenAI launch?</h2>
      <p>
        Cognizant launched a service that puts OpenAI models to work inside
        Oracle finance software. It covers customer billing and collections,
        supplier payments, the close, treasury, and planning.{" "}
        <a href="https://www.dqindia.com/news/cognizant-brings-openai-agents-into-oracle-finance-workflows-12937158" rel="noopener">
          Dataquest India reports
        </a>{" "}
        that each company sets how far the agents can act alone, and finance
        staff keep the approvals.
      </p>
      <p>
        The same report says Cognizant hasn&apos;t disclosed customer
        deployments, pricing or measured gains. I&apos;d treat it as a sales
        conversation until they show you a live customer of your size.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-alt-coffeeshop-v2.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          Dubai, UAE.
        </figcaption>
      </figure>

      <h2>Which route into Oracle should I try first?</h2>
      <p>
        Try the route you already pay for. The common mistake is buying a
        project before anyone has checked the licence.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Route</th>
            <th style={th}>Software cost</th>
            <th style={th}>Who it suits</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Agents built into Oracle Fusion</td>
            <td style={td}>No additional cost, per Oracle</td>
            <td style={td}>Companies already on Fusion</td>
          </tr>
          <tr>
            <td style={td}>NetSuite AI Connector with ChatGPT or Claude</td>
            <td style={td}>Connector is free, the AI plan may not be</td>
            <td style={td}>Companies on NetSuite with one keen finance lead</td>
          </tr>
          <tr>
            <td style={td}>OpenAI models bought through Oracle Marketplace</td>
            <td style={td}>Eligible Oracle credits can pay. US only at the last update</td>
            <td style={td}>US companies with unspent Oracle cloud credits</td>
          </tr>
          <tr>
            <td style={tdLast}>Cognizant&apos;s packaged offering</td>
            <td style={tdLast}>Not published</td>
            <td style={tdLast}>Large groups that need an integrator</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sources:{" "}
        <a href="https://www.oracle.com/il-en/news/announcement/ai-world-oracle-ai-agents-help-finance-leaders-accelerate-business-insights-and-boost-efficiency-2025-10-15/" rel="noopener">Oracle on Fusion agents</a>,{" "}
        <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_4160616848.html" rel="noopener">Oracle&apos;s NetSuite connector FAQ</a>{" "}
        and{" "}
        <a href="https://openai.com/index/openai-on-oracle-cloud" rel="noopener">OpenAI on Oracle Marketplace, updated 7 August 2026</a>.
      </p>

      <h2>How much could an agent save me?</h2>
      <p>
        Up to $45,120 a year on 1,000 supplier invoices a month, if you go from
        average to excellent. APQC, a benchmarking body, put the median cost of
        processing one invoice at $5.83 and the best quarter of companies at
        $2.07 or less, in{" "}
        <a href="https://www.cfo.com/news/metric-of-the-month-accounts-payable-cost/" rel="noopener">
          figures published by CFO.com in 2018
        </a>
        .
      </p>
      <p>
        The gap is $3.76 an invoice. Multiply it by 12,000 invoices a year and
        you get $45,120. The data is old, so put in your own cost and volume.
        That answer is your ceiling. If a supplier quotes $100,000 for the
        invoice job alone, it takes more than 2 years to pay back.
      </p>

      <h2>What should I check before an agent can post anything?</h2>
      <p>
        Check the login, the log and the approver. I&apos;d run it in this
        order over 60 days.
      </p>
      <ol>
        <li>Days 1 to 5: create a separate role for the agent with read only access. NetSuite&apos;s{" "}
          <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0204094545.html" rel="noopener">companion app</a>{" "}
          includes a View Only role you can start from. NetSuite logs every tool an agent uses, so name the person who reads that log each week.</li>
        <li>Days 6 to 30: give it one job, such as listing invoices that don&apos;t match the purchase order. Your team does the same job by hand and you compare the two lists.</li>
        <li>Days 31 to 60: let it draft entries if it agreed with your team on at least 95 of the last 100 items. A named person approves each one.</li>
        <li>After day 60: decide on the next job. Payments and supplier bank details stay with people.</li>
      </ol>
      <p>
        Take the risk seriously.{" "}
        <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_9002708453.html" rel="noopener">
          Oracle&apos;s own guidance
        </a>{" "}
        warns that hidden instructions in a PDF can push an agent into actions
        nobody asked for, including payments and approvals. A supplier invoice
        is a PDF from a stranger. My full sign-off list is in{" "}
        <Link href="/blog/ai-finance-agents-controls">controls for finance agents</Link>.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite and had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I
        build and run agent systems inside companies, and I coach CFOs one to
        one.
      </p>
      <p>
        I start with reading jobs because a wrong answer costs you a
        conversation, and a wrong posting costs you a correction in the
        ledger. A live cash runway figure is a good first one. It only needs to
        read, and the CFO can check it against the bank in 5 minutes.
      </p>

      <h2>Can ChatGPT connect to NetSuite?</h2>
      <p>{FAQ_NETSUITE}</p>

      <h2>Are Oracle's own AI agents free?</h2>
      <p>{FAQ_FREE}</p>

      <h2>Can an AI agent post journals in Oracle?</h2>
      <p>{FAQ_JOURNALS}</p>

      <h2>Where I come in</h2>
      <p>
        I build this inside finance teams and teach CFOs to run it themselves.
        Start with the map at <Link href="/ai-for-cfos">AI for CFOs</Link>, read
        what the role looks like on{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, or book a one to
        one session on the <Link href="/coach">coaching page</Link>. Which
        Oracle job eats most of your team&apos;s week? Tell me at{" "}
        <Link href="https://meethayat.com/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
