import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-much-does-an-ai-sdr-cost-2027-01-02";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2027-01-02";
const MOD = "2027-01-02";
const TITLE = "How Much Does an AI SDR Cost?";
const DESC =
  "AI SDR software costs about $36,000 to $45,000 a year for 2,000 new prospects a month. Add the person who answers replies and it's about $93,000, against $114,000 for a US SDR. Live prices and a cost per meeting sum, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-alt-office-wave-v3.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (Dubai, United Arab Emirates). Hayat Amin builds and runs AI systems for how much does an ai sdr cost";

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
  "An AI SDR costs about $36,000 to $45,000 a year in software if you're contacting 2,000 new people a month. Add half a person to answer the replies and the total starts at about $93,000. One human SDR in the US costs about $114,000 with benefits.";

const FAQ_1 =
  "Yes, if it gets you enough meetings. In my sum, the AI setup costs $93,000 a year against $114,000 for a person. It wins on cost per meeting once it produces more than about 4 held meetings for every 1,000 people contacted.";

const FAQ_2 =
  "AiSDR says to expect 1 to 3 meetings for each 100 contacts, and calls that a guide, with no guarantee. Budget on half the low end, which is 5 per 1,000. Count meetings held, because a booked call nobody joins isn't worth anything.";

const FAQ_3 =
  "It's mostly the person who answers replies. AiSDR also lists ready to use mailboxes at $33 each and a fully managed service at $2,500 a month. 11x says data, mailboxes and onboarding are included, but you bring your own CRM licence.";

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
        { "@type": "Thing", name: "AI SDR cost" },
        { "@type": "Thing", name: "AI agent operator", url: `${SITE}/services/ai-agent-operator/` },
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
          name: "Is an AI SDR cheaper than hiring an SDR?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_1 },
        },
        {
          "@type": "Question",
          name: "How many meetings does an AI SDR book?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_2 },
        },
        {
          "@type": "Question",
          name: "What extra costs come with an AI SDR?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_3 },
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
      keywords: "Hayat Amin, AI SDR cost, AI sales agents, AI operator, Dubai, United Arab Emirates",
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

      <span className="op-eyebrow">AI for sales · Updated {MOD}</span>
      <h1>How Much Does an AI SDR Cost?</h1>
      <p className="op-lede">{LEAD_ANSWER}</p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CEOs and CFOs of
        B2B companies pricing one up. An SDR is a sales development rep, the
        person who finds new prospects and books first meetings. An AI SDR is
        software that does the finding, the writing and the sending.
      </p>

      <h2>In short</h2>
      <ul>
        <li>AiSDR charges $1.50 for each person it contacts, and 11x starts at $36,000 to $45,000 a year for 2,000 new prospects a month.</li>
        <li>The median SDR pay package is $80,000 before benefits, in Bridge Group&apos;s survey of 351 B2B companies.</li>
        <li>In my sum, the AI setup is cheaper per meeting once it gets about 4 held meetings from every 1,000 people.</li>
      </ul>

      <h2>What do AI SDR tools charge?</h2>
      <p>
        Most charge by how many people you contact. I read these prices on the sellers&apos; own pages, on 2 January 2027.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Tool</th>
            <th style={th}>Published price</th>
            <th style={th}>What to check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}><a href="https://aisdr.com/pricing/" rel="noopener">AiSDR</a></td>
            <td style={td}>$1.50 per person contacted, pay as you go</td>
            <td style={td}>Team plans for 1,000+ people a month are quoted, on quarterly contracts</td>
          </tr>
          <tr>
            <td style={td}><a href="https://11x.ai/products/alice/pricing" rel="noopener">11x</a> (Growth plan)</td>
            <td style={td}>$36,000 a year on its pricing page, $3,750 a month in its <a href="https://docs.11x.ai/help-center/overview/11x-pricing-overview" rel="noopener">help centre</a></td>
            <td style={td}>Billed annually, up to 2,000 new prospects a month</td>
          </tr>
          <tr>
            <td style={td}><a href="https://www.artisan.co/pricing" rel="noopener">Artisan</a></td>
            <td style={td}>No figure on its pricing page, so you talk to sales</td>
            <td style={td}>A rival, <a href="https://www.11x.ai/guides/artisan-pricing" rel="noopener">11x, says</a> the Employee plan is $600 a month, billed annually</td>
          </tr>
          <tr>
            <td style={tdLast}><a href="https://www.salesforce.com/agentforce/pricing/" rel="noopener">Salesforce Agentforce</a></td>
            <td style={tdLast}>$500 per 100,000 credits, with 20 credits used per action</td>
            <td style={tdLast}>You build the sales agent yourself, so add that time</td>
          </tr>
        </tbody>
      </table>
      <p>
        11x shows two prices for the same plan. The gap is $9,000 a year, so get the figure in writing before you sign.
      </p>

      <h2>Why do companies get the cost wrong?</h2>
      <p>
        They compare the software fee with a salary and stop there. The tool sends the messages, but somebody still has to answer a buyer who writes back with a hard question.
      </p>
      <p>
        The salary side is usually wrong too. <a href="https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group" rel="noopener">Bridge Group&apos;s 2025 report</a> puts median SDR pay at $80,000 if they hit target, made up of $55,000 base and $25,000 variable. Only 60% of reps hit quota, and a new one takes 3 months to get up to speed.
      </p>
      <p>
        Benefits come on top. They&apos;re 30% of what US private employers pay for staff, according to the <a href="https://www.bls.gov/news.release/ecec.nr0.htm" rel="noopener">Bureau of Labor Statistics</a> for September 2026. That turns $80,000 of pay into about $114,000.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-alt-office-wave-v3.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in Dubai,
          United Arab Emirates.
        </figcaption>
      </figure>

      <h2>What does each meeting cost?</h2>
      <p>
        A human SDR on target costs about $950 per held meeting. Bridge Group&apos;s median quota is 10 held meetings a month, so $114,000 buys 120 a year. The AI rows below use 2,000 people a month, or 24,000 a year.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Setup</th>
            <th style={th}>Yearly cost</th>
            <th style={th}>Held meetings a year</th>
            <th style={th}>Cost per meeting</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>One human SDR, on quota</td>
            <td style={td}>$114,000</td>
            <td style={td}>120</td>
            <td style={td}>$950</td>
          </tr>
          <tr>
            <td style={td}>AI SDR, 10 meetings per 1,000 people</td>
            <td style={td}>$93,000</td>
            <td style={td}>240</td>
            <td style={td}>$388</td>
          </tr>
          <tr>
            <td style={td}>AI SDR, 5 per 1,000</td>
            <td style={td}>$93,000</td>
            <td style={td}>120</td>
            <td style={td}>$775</td>
          </tr>
          <tr>
            <td style={tdLast}>AI SDR, 2.5 per 1,000</td>
            <td style={tdLast}>$93,000</td>
            <td style={tdLast}>60</td>
            <td style={tdLast}>$1,550</td>
          </tr>
        </tbody>
      </table>
      <p>
        The $93,000 is made up of $36,000 of software plus $57,000 for half an SDR to handle replies. The half is my assumption, so put your own number in. At the $45,000 price, add $9,000.
      </p>
      <p>
        The first AI row is the bottom of AiSDR&apos;s own range. It&apos;s a seller&apos;s estimate, so I wouldn&apos;t build a budget on it. You break even at 98 meetings a year, or about 4 per 1,000 people.
      </p>

      <h2>How should I test one before I sign?</h2>
      <p>
        Spend about $3,000 over 60 days and count held meetings. Don&apos;t sign an annual contract until you&apos;ve seen your own rate.
      </p>
      <ol>
        <li>Week 1: write down who you sell to, and name one person who owns every reply.</li>
        <li>Week 2: have a person read the first 50 messages before they go. Fix the rules when a message is wrong.</li>
        <li>Weeks 3 to 7: contact 2,000 people. At $1.50 each that&apos;s $3,000.</li>
        <li>Week 8: count meetings held. Under 8 means it costs more per meeting than a person on quota, so stop or change the list. At 20, ask for a volume price.</li>
      </ol>
      <p>
        Eight meetings is a small sample. If you land between 6 and 12, run another 2,000 people before you decide.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for CFOs who teaches finance leaders how to build AI into finance operations. I spent twenty years in the C-suite and had three exits, including Cake to American Express and Tripbod to TripAdvisor.
      </p>
      <p>
        I&apos;d sign this off as a cost per held meeting, never as a headcount saving. The pipeline systems I build do the account research overnight, and a person picks up the conversation in the morning. If you&apos;re deciding how many reps to keep, read{" "}
        <Link href="/blog/can-an-ai-sdr-replace-my-outbound-sales-team-2026-08-23">can an AI SDR replace my outbound team</Link>.
      </p>

      <h2>Is an AI SDR cheaper than hiring an SDR?</h2>
      <p>{FAQ_1}</p>

      <h2>How many meetings does an AI SDR book?</h2>
      <p>{FAQ_2}</p>

      <h2>What extra costs come with an AI SDR?</h2>
      <p>{FAQ_3}</p>

      <h2>Where I come in</h2>
      <p>
        I build and run AI sales pipeline systems inside companies, and I want cost per meeting tracked from week 1. See how I work as an{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator</Link>, or start with{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link> if finance is the one asking. What does a held meeting cost you today? Book a call at{" "}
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
