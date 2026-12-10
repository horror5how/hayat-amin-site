import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "does-ai-accounts-payable-automation-work-2026-12-10";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-10";
const MOD = "2026-12-10";
const TITLE = "Does AI Accounts Payable Automation Work?";
const DESC =
  "Yes, on routine invoices. An AI agent can read, code and match supplier invoices once it has about 300 of your past coded invoices to work from. APQC puts the median cost at $5.83 an invoice against $2.07 for the best quartile. A worked sum and a 4 step rollout, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portrait-event.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, UK). Hayat Amin builds and runs AI systems for does ai accounts payable automation work";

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
  "Yes, on routine invoices. An AI agent can read a supplier invoice, code it and match it to the purchase order once it has about 300 of your past coded invoices to work from, and APQC puts the median cost at $5.83 an invoice against $2.07 or less for the best quarter of companies.";

const FAQ_CAN =
  "Yes, most of it. An agent reads the invoice, picks the supplier and the ledger code, checks it against the purchase order and the goods received, and flags duplicates. It won't touch new suppliers, bank detail changes or the payment run, and a person approves those.";

const FAQ_REPLACE =
  "It takes the typing, and the people keep the judgement. In the AP teams I've worked with, keying and chasing went to the agent and the people moved to exceptions, supplier queries and checking a sample. The saving shows up as hiring that doesn't happen when invoice volume grows.";

const FAQ_WHAT =
  "Accounts payable (AP) automation is software that handles supplier bills from arrival to payment. Older tools read the text and follow fixed rules. An AI agent also reads your past decisions, so it can code an invoice it hasn't seen before. That's why it copes with a new supplier.";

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
        { "@type": "Thing", name: "AI accounts payable automation" },
        { "@type": "Thing", name: "AI agents for finance teams" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Does AI accounts payable automation work?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Can AI do accounts payable?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_CAN },
        },
        {
          "@type": "Question",
          name: "Will AI replace accounts payable jobs?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_REPLACE },
        },
        {
          "@type": "Question",
          name: "What is accounts payable automation?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_WHAT },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, London",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, accounts payable, AI agents, AI for CFOs, AI coach for CFOs, CFO who does AI operations, London, UK",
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
        { label: "Does AI Accounts Payable Automation Work?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>Does AI Accounts Payable Automation Work?</h1>
      <p className="op-lede">
        Yes, on routine invoices. An AI agent can read a supplier invoice,
        code it and match it to the purchase order once it has about 300 of
        your past coded invoices to work from, and APQC puts the median cost
        at $5.83 an invoice against $2.07 or less for the best quarter of
        companies.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CFOs and
        finance leads at companies of 30 to 500 people who have been sold AP
        automation before and want to know what an agent changes.
      </p>

      <h2>In short</h2>
      <ul>
        <li>An agent handles reading, coding, matching and duplicate checks. A person keeps supplier set up, bank changes and the payment run.</li>
        <li>Run it on 300 past invoices before it touches a live one, and go live at 95% agreement with your team.</li>
        <li>On 1,000 invoices a month, moving from $10 to $2.07 an invoice is about $95,000 a year.</li>
      </ul>

      <h2>Why do AP automation projects disappoint?</h2>
      <p>
        Most fail because the company buys a scanner and calls it AI. Older
        tools read the text off a PDF and then follow fixed rules, so every
        new supplier or odd layout lands in an exceptions queue. In the
        companies I&apos;ve worked in, that queue had no owner, grew every
        month, and the team went back to keying by hand inside 6 months.
      </p>
      <p>
        The second mistake runs the other way. A CFO switches on auto
        approval in week 1, the agent codes a $40,000 software renewal to
        the wrong cost centre, and the board pack is wrong before anyone
        looks. I&apos;ve seen both. The fix for each is the same order of
        steps, below.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portrait-event.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          London, UK. He tests an AP agent on 300 old invoices before it sees
          a new one.
        </figcaption>
      </figure>

      <h2>What is AI accounts payable automation worth?</h2>
      <p>
        On 1,000 invoices a month, it&apos;s worth about $95,000 a year if
        you move from the bottom quarter to the top. APQC benchmark data
        reported by{" "}
        <a href="https://www.cfo.com/news/metric-of-the-month-accounts-payable-cost/659393/" rel="noopener">
          CFO.com in February 2018
        </a>{" "}
        gives these costs per invoice processed. Run the sum on your own
        volume.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>APQC group</th>
            <th style={th}>Cost per invoice</th>
            <th style={th}>1,000 invoices a month</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Bottom quarter</td>
            <td style={td}>$10.00 or more</td>
            <td style={td}>$10,000 a month</td>
          </tr>
          <tr>
            <td style={td}>Median</td>
            <td style={td}>$5.83</td>
            <td style={td}>$5,830 a month</td>
          </tr>
          <tr>
            <td style={tdLast}>Top quarter</td>
            <td style={tdLast}>$2.07 or less</td>
            <td style={tdLast}>$2,070 a month</td>
          </tr>
        </tbody>
      </table>
      <p>
        The gap from bottom to top is $7,930 a month, or $95,160 a year.
        From the median it&apos;s $3,760 a month, about $45,000 a year. The
        figures are from 2018, so treat them as the shape of the gap, and
        price your own cost by dividing AP salaries and software by invoices
        a month.
      </p>

      <h2>How do I roll out an AI agent in accounts payable?</h2>
      <p>
        I use 4 steps over about 8 weeks, one process and one named owner.
      </p>
      <ol>
        <li>Weeks 1 to 2: the agent codes 300 invoices your team already coded, and nothing posts. I count how often it agrees.</li>
        <li>At 95% agreement it goes live in draft. It codes and matches each new invoice to the purchase order and goods received, and a person approves every one.</li>
        <li>From week 6, invoices under a set value (I start at £5,000) that match the order post on their own. A person checks a 10% sample each week.</li>
        <li>Never handed over: new suppliers, bank detail changes and the payment run. Changed bank details are the classic invoice fraud, so a person calls the supplier on a known number.</li>
      </ol>
      <p>
        I covered the sign off rules in full in{" "}
        <Link href="/blog/ai-finance-agents-controls">controls for finance agents</Link>,
        and AP sits in my list of{" "}
        <Link href="/blog/ai-agents-for-finance">the first five finance agents to build</Link>.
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
        The AP agent is the one I build second, after bank matching. It
        reads the same ledger, so by the time the team arrives the bank is
        matched and the overnight invoices are coded and waiting for a yes.
        The people I&apos;ve worked with stop keying and start asking why a
        supplier&apos;s price went up 8%, which is the question I&apos;d
        want them asking.
      </p>

      <h2>Can AI do accounts payable?</h2>
      <p>{FAQ_CAN}</p>

      <h2>Will AI replace accounts payable jobs?</h2>
      <p>{FAQ_REPLACE}</p>

      <h2>What is accounts payable automation?</h2>
      <p>{FAQ_WHAT}</p>

      <h2>Where I come in</h2>
      <p>
        This is work I do inside companies and teach CFOs to run themselves.
        The finance agents I build are mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the role looks like
        is at <Link href="/ai-native-cfo">the AI-native CFO</Link>, and one to
        one coaching is at <Link href="/coach">the coach page</Link>. How many
        invoices does your team key each month? Tell me at{" "}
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
