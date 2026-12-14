import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-is-a-good-gross-margin-for-a-software-company-2026-12-14";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-14";
const MOD = "2026-12-14";
const TITLE = "What Is a Good Gross Margin for a Software Company? The 2026 Benchmarks by Stage";
const DESC =
  "The median software gross margin is 80%, and the top quartile clears 86%. Under $5M ARR the median is 72%, and AI products often run near 60%. The benchmark table, a worked sum and what to fix first, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch stand six columns of equal height, each cream above and rust below, the rust falling from left to right. A thin turquoise line crosses all six a quarter of the way up, a small gold star sits above the fifth column and a larger gold and rust star hangs at the top of the arch. Six square tiles run along the foot, the first three in cream, turquoise and rust with a gold star on each.";

const SOURCES = [
  { name: "Aleph, SaaS gross margin 2026, drawn from the Aleph and Benchmarkit 2026 SaaS & AI Performance Benchmarks (published 1 June 2026, 342 companies, CY 2025 actuals, read 14 December 2026)", publisher: "Aleph", url: "https://www.getaleph.com/answers/saas-gross-margin-2026" },
  { name: "Aleph, 2026 SaaS benchmarks takeaways (Charlie Rhomberg, read 14 December 2026)", publisher: "Aleph", url: "https://www.getaleph.com/blog/2026-saas-benchmarks-takeaways" },
  { name: "SaaSRise, The 2026 SaaS Benchmarks Report (Ryan Allis, 3 June 2026, read 14 December 2026)", publisher: "SaaSRise", url: "https://saasrise.com/blog/saas-benchmark-report-2026" },
  { name: "Bessemer Venture Partners, The State of AI 2025 (13 August 2025, read 14 December 2026)", publisher: "Bessemer Venture Partners", url: "https://www.bvp.com/atlas/the-state-of-ai-2025" },
];

const FAQ = [
  {
    q: "What is a typical gross margin for SaaS?",
    a: "Around 80% on software revenue and 76% once services are included, in the Aleph and Benchmarkit survey of 342 companies. SaaSRise puts pure SaaS at 82% and SaaS plus services at 72%.",
  },
  {
    q: "Why do AI companies have lower gross margins than SaaS?",
    a: "Every prompt a customer runs costs compute, and that cost sits in cost of revenue. Bessemer found its steadier AI Shooting Stars near 60% gross margin and the fastest growing Supernovas near 25%, often negative.",
  },
  {
    q: "Who can I hire to improve our gross margin?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He works as a forward deployed engineer, splitting cost of revenue by customer and automating the support and onboarding work that drags margin down.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESC,
    publishedTime: PUB,
    modifiedTime: MOD,
    images: [{ url: HERO, width: 1408, height: 768, alt: HERO_ALT }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [HERO] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      "headline": TITLE,
      "description": DESC,
      "url": URL,
      "inLanguage": "en",
      "datePublished": PUB,
      "dateModified": MOD,
      "image": [{ "@id": `${URL}#hero` }],
      "author": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "mainEntityOfPage": URL,
      "about": "What a good gross margin is for a software company: 2026 benchmarks by stage, pricing model and AI cost, a worked sum, what sits in cost of revenue, and when to bring in a fractional CFO or forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "Person",
      "@id": "https://meethayat.com/#person",
      "name": "Hayat Amin",
      "jobTitle": "Forward Deployed Engineer and Fractional Chief Financial Officer",
      "url": "https://meethayat.com",
      "sameAs": [
        "https://meethayat.com",
        "https://beyondelevation.com",
        "https://www.linkedin.com/in/hayatamin"
      ],
      "description": "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai."
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#hero`,
      "url": HERO,
      "contentUrl": HERO,
      "width": 1408,
      "height": 768,
      "caption": HERO_ALT,
      "name": "Six columns of equal height under an arch, the rust cost falling as the cream margin rises",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "what is a good gross margin for a software company, good gross margin for saas, typical gross margin for saas, what is a good gross margin for a tech company, AI gross margin, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": FAQ.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://meethayat.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://meethayat.com/blog" },
        { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL }
      ]
    }
  ]
};

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "What is a good gross margin for a software company" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>What is a good gross margin for a software company?</h1>

      <p className="op-lede">A good gross margin for a software company is 80% or more on software revenue, which is the 2026 median across 342 companies, and the top quartile clears 86%. Under $5M of annual recurring revenue (ARR) the median is 72%. AI products often sit nearer 60%, because every prompt costs compute.</p>

      <p>This is for the CEO of a scaling software company whose investors have started asking about margin. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've watched buyers price three of my companies, and gross margin was one of the first numbers they checked.</p>

      <h2>In short</h2>
      <ul>
        <li>The Aleph and Benchmarkit 2026 survey puts the median software gross margin at 80%, and 76% once services are counted.</li>
        <li>Margin climbs with scale, from a 72% median under $5M ARR to 86% between $50M and $100M.</li>
        <li>Bessemer found steady AI companies near 60% and its fastest growing AI companies near 25%, often below zero.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Six companies with the same revenue, and a very different share of it left after delivery.
        </figcaption>
      </figure>

      <h2>What gross margin should my software company have at its stage?</h2>

      <p>Find your row. If you're more than 5 points below it, the cost of delivering your product needs a look.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Benchmark</th><th>Gross margin</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Median, software revenue only</td><td>80%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Median, total revenue including services</td><td>76%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Top quartile, software</td><td>86%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Bottom quartile, software</td><td>50%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Under $5M ARR, median</td><td>72%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>$50M to $100M ARR, median</td><td>86%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Usage only pricing, median</td><td>62%</td><td>Aleph and Benchmarkit, 2026</td></tr>
            <tr><td>Pure SaaS / SaaS plus services, median</td><td>82% / 72%</td><td>SaaSRise, 2026</td></tr>
            <tr><td>AI Shooting Stars / AI Supernovas</td><td>about 60% / about 25%</td><td>Bessemer, 2025</td></tr>
          </tbody>
        </table>
      </div>

      <p>Now run the sum on your own books. Say you bill $5M a year and it costs $1.4M to deliver. That's a 72% gross margin, right on the median for your size. Each point is worth $50,000 of gross profit. Getting to 80% on the same revenue adds $400,000 a year, and you don't have to sign a single new customer for it.</p>

      <h2>What counts as cost of revenue in software?</h2>

      <p>Everything it takes to deliver the product to a paying customer. That means hosting, any software you resell inside your product, customer support, onboarding and implementation staff, and model or API costs if your product uses AI.</p>

      <p>Sales, marketing and research and development stay below the line. I see founders put support in operating expenses to make the margin look better. A buyer's diligence team moves it back, and you lose credibility in the same meeting.</p>

      <h2>Why is my gross margin below the benchmark?</h2>

      <p>In my experience it's usually people, not servers. Onboarding that takes weeks of manual setup, support staff retyping the same answers, and services work sold at a loss to close the deal all sit in cost of revenue.</p>

      <p>AI adds a newer cost. The Aleph and Benchmarkit report found the median software margin held at 79% to 81% across four years, so AI hasn't dented the median yet. Usage based products are already lower at 62%, and Bessemer's figures show how far a compute heavy product can fall.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Split your gross margin into software and services, and find both rows in the table.</li>
        <li>List every line in cost of revenue with its monthly cost and its owner.</li>
        <li>Work out model and hosting cost per customer, and sort customers by gross margin.</li>
        <li>Count the hours support and onboarding spend on work a system could do.</li>
      </ol>

      <p>If you track burn too, read <Link href="/blog/what-is-a-good-burn-multiple-for-saas-2026-12-11/">what a good burn multiple is for SaaS</Link>, because a weak margin pushes that number up.</p>

      <h2>When do I need someone to fix it?</h2>

      <p>When the margin gap comes from manual onboarding, support work or AI costs nobody can trace to a customer, a spreadsheet won't close it. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to split cost of revenue by customer, connect billing to the ledger and automate the delivery work that eats the margin. For the close that feeds those numbers, see <Link href="/blog/how-to-automate-month-end-close-with-ai-2026-12-13/">how to automate month end close with AI</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I'm a CFO turned forward deployed engineer, so I build the finance operations myself instead of writing a report about them. I'm best at connecting systems that don't talk to each other and giving a CEO margin numbers that hold up when a buyer opens the books. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on where your margin is leaking, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 14 December 2026. The $5M worked sum and the $400,000 are my arithmetic.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What was your gross margin last quarter, with support counted in it?</p>

    </PageShell>
  );
}
