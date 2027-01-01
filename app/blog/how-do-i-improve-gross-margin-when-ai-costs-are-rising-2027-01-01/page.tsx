import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-do-i-improve-gross-margin-when-ai-costs-are-rising-2027-01-01";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2027-01-01";
const MOD = "2027-01-01";
const TITLE = "How Do I Improve Gross Margin When AI Costs Are Rising?";
const DESC =
  "Track AI cost per customer, move slow jobs to half price batch runs, use a cheaper model where it passes your test, and bill for heavy use. In my worked sum on $10M of revenue, gross margin recovers from 70% to 74.8%. The table to copy, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-alt-office-heavier-v2.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (New York, US). Hayat Amin builds and runs AI systems for how do i improve gross margin when ai costs are rising";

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
  "Track AI cost per customer, then make four moves: run slow jobs in half price batches, use a cheaper model where it passes your test, cap retries and bill for heavy use. In my worked sum on $10 million of revenue, those moves take gross margin from 70% back to 74.8%.";

const FAQ_1 =
  "Yes, when the AI runs inside the product your customer pays for. Put model, hosting and search charges in cost of revenue. AI your own staff use, such as a coding assistant, sits in operating expenses. Write the rule down and get your auditor to agree it.";

const FAQ_2 =
  "ICONIQ's 2026 survey of about 300 software executives projects an average of 53% for AI products in 2026, up from 45% in 2025. It's expected to reach 59% in 2027. Report your AI product on its own line, so it doesn't hide inside your older software margin.";

const FAQ_3 =
  "Raise them for heavy users first. Set a monthly allowance that covers most customers, then charge for use above it. Don't surprise anyone, so give notice before renewal and show each customer their own usage. A flat rise for everyone makes light users pay for heavy ones.";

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
        { "@type": "Thing", name: "Gross margin and AI costs" },
        { "@type": "Thing", name: "AI-native CFO", url: `${SITE}/ai-native-cfo` },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: TITLE,
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Do AI costs go in cost of goods sold?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_1 },
        },
        {
          "@type": "Question",
          name: "What is a good gross margin for an AI product?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_2 },
        },
        {
          "@type": "Question",
          name: "Should I raise prices to cover AI costs?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_3 },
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
      keywords: "Hayat Amin, AI for CFOs, gross margin, AI costs, AI coach for CFOs, New York, US",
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
      <h1>How Do I Improve Gross Margin When AI Costs Are Rising?</h1>
      <p className="op-lede">{LEAD_ANSWER}</p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CFOs and CEOs of
        growing companies that sell a product with AI inside it. Gross margin is
        the share of revenue left after you pay to deliver the product.
      </p>

      <h2>In short</h2>
      <ul>
        <li>Average gross margin on AI products is projected at 53% for 2026, up from 45% in 2025, in ICONIQ&apos;s survey.</li>
        <li>Only 11% of organisations can forecast AI spending to within 10%, according to Mavvrik and Benchmarkit.</li>
        <li>On $10 million of revenue, every $100,000 of AI cost you remove adds one point of gross margin.</li>
      </ul>

      <h2>Why do AI costs eat gross margin?</h2>
      <p>
        Your customer pays a flat fee, but your AI bill grows with every request.
        A busy customer costs you more each month while paying the same.
      </p>
      <p>
        Agents make it harder to predict, because they try again when they get
        something wrong.{" "}
        <a href="https://www.iconiq.com/growth/insights/state-of-ai-2026" rel="noopener">ICONIQ&apos;s 2026 State of AI report</a>{" "}
        describes a workflow budgeted at 10 cents a run that drifted past $1.50
        as agents retried. That&apos;s 15 times the budget.
      </p>
      <p>
        Few companies see it coming. Only 11% can forecast AI spending to within
        10%, down from 15% in 2025, as{" "}
        <a href="https://cfodive.com/news/1-in-4-companies-delay-cancel-ai-projects-over-cost/827524" rel="noopener">CFO Dive reported</a>{" "}
        in August. Mavvrik, which ran that survey with Benchmarkit, sells AI
        cost software, so read it with that in mind.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-alt-office-heavier-v2.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in New
          York, US.
        </figcaption>
      </figure>

      <h2>How much margin can I win back?</h2>
      <p>
        In this example, 4.8 of the 6 points lost. The company has $10 million of
        revenue and $1.8 million of other delivery costs. Its AI bill doubles
        from $600,000 to $1.2 million. Each row builds on the one above.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Step</th>
            <th style={th}>Revenue</th>
            <th style={th}>AI cost</th>
            <th style={th}>Gross margin</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Last year</td>
            <td style={td}>$10.0M</td>
            <td style={td}>$600,000</td>
            <td style={td}>76.0%</td>
          </tr>
          <tr>
            <td style={td}>AI cost doubles, nothing changed</td>
            <td style={td}>$10.0M</td>
            <td style={td}>$1,200,000</td>
            <td style={td}>70.0%</td>
          </tr>
          <tr>
            <td style={td}>Move 30% of AI spend to batch at half price</td>
            <td style={td}>$10.0M</td>
            <td style={td}>$1,020,000</td>
            <td style={td}>71.8%</td>
          </tr>
          <tr>
            <td style={td}>Move 40% of the live work to a model at half the price</td>
            <td style={td}>$10.0M</td>
            <td style={td}>$852,000</td>
            <td style={td}>73.5%</td>
          </tr>
          <tr>
            <td style={td}>Cut 10% of what&apos;s left by capping retries</td>
            <td style={td}>$10.0M</td>
            <td style={td}>$766,800</td>
            <td style={td}>74.3%</td>
          </tr>
          <tr>
            <td style={tdLast}>Bill $200,000 for use above the allowance</td>
            <td style={tdLast}>$10.2M</td>
            <td style={tdLast}>$766,800</td>
            <td style={tdLast}>74.8%</td>
          </tr>
        </tbody>
      </table>
      <p>
        The company and the percentages moved are my illustration. The half price
        figures come from{" "}
        <a href="https://platform.claude.com/docs/en/about-claude/pricing" rel="noopener">Anthropic&apos;s price list</a>,
        read on 1 January 2027. Put your own numbers in, and don&apos;t change the order.
      </p>

      <h2>What should I do first?</h2>
      <p>
        Get AI cost per customer, because you can&apos;t fix a bill you
        can&apos;t split. I&apos;d give the whole job 30 days.
      </p>
      <ol>
        <li>Days 1 to 7: tag every AI request with the customer and the feature. Rank customers by gross margin and look at the worst 10.</li>
        <li>Days 8 to 12: find work nobody is waiting for, such as overnight reports. Anthropic takes 50% off both input and output for batch jobs.</li>
        <li>Days 13 to 20: test a cheaper model on 100 real tasks. Claude Sonnet 5.6 costs $2 per million input tokens (small chunks of text) and $10 for output. Opus 5.6 costs $4 and $20. Switch a task only if the quality holds.</li>
        <li>Days 21 to 25: cap retries at 2, then pass the task to a person. Set a spending limit per run.</li>
        <li>Days 26 to 30: set a usage allowance and a price above it, ready for the next renewal.</li>
      </ol>
      <p>
        Ask your engineers about caching too. It stores text you send again and
        again, and a repeat read on those two models costs 5% of the normal input
        price. Storing it costs 25% extra for five minutes, so it only pays when
        the text is reused.
      </p>
      <p>
        You won&apos;t be alone in billing for usage. Of the companies in
        ICONIQ&apos;s survey that charge by consumption, 84% pass on at least
        some of their AI bill, according to{" "}
        <a href="https://www.saastr.com/the-builders-economy-10-metrics-from-iconiqs-newest-2026-state-of-ai-report" rel="noopener">SaaStr&apos;s summary</a>.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for CFOs
        who teaches finance leaders how to build AI into finance operations. I
        spent twenty years in the C-suite and had three exits, including Cake to
        American Express and Tripbod to TripAdvisor.
      </p>
      <p>
        I treat the AI bill like payroll. It gets an owner, a budget and a line
        in the monthly pack. I&apos;d ask for one number every Monday, which is AI
        cost as a percentage of revenue. In the example it went from 6% to 12%,
        and a CFO should hear about that in week 1. For where your margin should
        sit, see{" "}
        <Link href="/blog/what-is-a-good-gross-margin-for-a-software-company-2026-12-14">gross margin benchmarks for software</Link>.
      </p>

      <h2>Do AI costs go in cost of goods sold?</h2>
      <p>{FAQ_1}</p>

      <h2>What is a good gross margin for an AI product?</h2>
      <p>{FAQ_2}</p>

      <h2>Should I raise prices to cover AI costs?</h2>
      <p>{FAQ_3}</p>

      <h2>Where I come in</h2>
      <p>
        I build the cost per customer view inside companies, and I coach CFOs one
        to one to run it themselves. Start with{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, read what an{" "}
        <Link href="/ai-native-cfo">AI-native CFO</Link> does, or see the{" "}
        <Link href="/coach">coaching</Link>. Do you know which customer costs you
        the most in AI today? Book a call at{" "}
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
