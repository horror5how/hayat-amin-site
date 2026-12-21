import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-is-a-good-ebitda-margin-for-a-software-company-2026-12-21";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-21";
const MOD = "2026-12-21";
const TITLE = "What is a good EBITDA margin for a software company? The benchmark by revenue band";
const DESC =
  "Private software firms with $10M to $50M of recurring revenue averaged about -4% EBITDA margin in 2025, $100M to $500M firms about 14%, and listed US software runs near 36%. The table by size, a Rule of 40 sum and what to fix first, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold arch, five blocks stand on a cream line. The first, in rust, hangs below the line. A thin cream block, a turquoise block and two tall gold blocks rise to the right, each with a star above it. A row of stars in cream, turquoise and rust runs along the foot.";

const SOURCES = [
  { name: "Aswath Damodaran, NYU Stern, operating and net margins by industry (US), updated January 2026 (read 21 December 2026)", publisher: "NYU Stern School of Business", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html" },
  { name: "Development Corporate, The 2026 SaaS Benchmarks Reveal a Valuation Trap, summarising the OPEXEngine 2026 SaaS Benchmark Report (published 22 May 2026, read 21 December 2026)", publisher: "Development Corporate", url: "https://developmentcorporate.com/?p=9409" },
  { name: "Development Corporate, SaaS Cost Cutting in 2026: The Margin Story Buyers Are Misreading, on the OPEXEngine 2026 data (published 10 June 2026, read 21 December 2026)", publisher: "Development Corporate", url: "https://developmentcorporate.com/corporate-development/saas-cost-cutting-in-2026-the-margin-story-buyers-are-misreading/" },
  { name: "SaaStr, KeyBanc's 2026 AI x Software Survey (read 21 December 2026)", publisher: "SaaStr", url: "https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product" },
  { name: "BCG, Rule of 40: Lessons from Top Performers in Software (published 20 May 2025, read 21 December 2026)", publisher: "Boston Consulting Group", url: "https://www.bcg.com/publications/2025/rule-of-40-lessons-from-top-performers-software" },
];

const FAQ = [
  {
    q: "Is a negative EBITDA margin normal for a SaaS company?",
    a: "Below $50M of recurring revenue, yes. KeyBanc's 2026 survey put the median at -3% for 2025, and -13% for venture backed firms. It stops being normal when growth slows and the loss doesn't shrink.",
  },
  {
    q: "What is the Rule of 40 for software companies?",
    a: "Revenue growth plus EBITDA margin should reach 40% or more. BCG found only 9% of private software companies under $30M of revenue cleared it, against 26% above $80M.",
  },
  {
    q: "Who can help me improve my software company's EBITDA margin?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat to set the margin plan, then builds the AI operations that take the manual work out of finance and support.",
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
      "about": "EBITDA margin benchmarks for software companies by recurring revenue band, the Rule of 40, a worked sum for the margin a company needs at its growth rate, and the costs a CFO cuts first",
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
      "name": "Five blocks rising from below a line to two tall gold columns under an arch",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "what is a good ebitda margin for a software company, saas ebitda margin benchmark, software ebitda margin by revenue, rule of 40, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "A good EBITDA margin for a software company" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>What is a good EBITDA margin for a software company?</h1>

      <p className="op-lede">It depends on size. Private software firms with $10M to $50M of annual recurring revenue averaged about -4% EBITDA margin in 2025, firms at $100M to $500M about 14%, and the 309 listed US system and application software companies run near 36%.</p>

      <p>This is for the founder or CEO of a scaling software company whose board, lender or buyer has started asking about EBITDA (earnings before interest, tax, depreciation and amortisation). <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat on the sell side of three exits, and a buyer always asks for this number early.</p>

      <h2>In short</h2>
      <ul>
        <li>OPEXEngine's 2026 benchmark puts EBITDA margin at about -4% for $10M to $50M firms and 29% for $500M to $1B firms.</li>
        <li>Damodaran's January 2026 data puts listed US system and application software at 35.93% of sales.</li>
        <li>Under $50M, a good margin is the one that gets growth plus margin to 40%.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Five blocks for five sizes of company, the first below the line and the last two in gold.</figcaption>
      </figure>

      <h2>What EBITDA margin do software companies make at each size?</h2>

      <p>Margin climbs with scale. Below $50M of recurring revenue, the typical firm is still around breakeven or below it.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Company size</th><th>EBITDA margin</th><th>Year</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Private SaaS, $10M to $50M ARR</td><td>About -4%</td><td>2025</td><td>OPEXEngine 2026</td></tr>
            <tr><td>Private SaaS, $50M to $100M ARR</td><td>1%</td><td>2025</td><td>OPEXEngine 2026</td></tr>
            <tr><td>Private SaaS, $100M to $500M ARR</td><td>14%</td><td>2025</td><td>OPEXEngine 2026</td></tr>
            <tr><td>Private SaaS, $500M to $1B ARR</td><td>29%</td><td>2025</td><td>OPEXEngine 2026</td></tr>
            <tr><td>Software survey median, 81 firms</td><td>-3%</td><td>2025</td><td>KeyBanc 2026</td></tr>
            <tr><td>Listed US internet software, 29 firms</td><td>9.52%</td><td>Jan 2026</td><td>Damodaran</td></tr>
            <tr><td>Listed US system and application software, 309 firms</td><td>35.93%</td><td>Jan 2026</td><td>Damodaran</td></tr>
          </tbody>
        </table>
      </div>

      <p>ARR means annual recurring revenue. The OPEXEngine figures come from Development Corporate's summary of the report. KeyBanc's sample is small, so read its median as a direction, not a rule.</p>

      <h2>How do I work out the margin my company needs?</h2>

      <p>Use the Rule of 40. Your revenue growth rate plus your EBITDA margin should add up to 40% or more.</p>

      <p>Take a company with $20M of ARR growing 20% a year at a -4% margin. Its score is 16. To reach 40 at the same growth, it needs a 20% margin, which is $4M of EBITDA instead of a $0.8M loss. That's a $4.8M swing.</p>

      <p>If the same company grew 45%, a -5% margin would still score 40. Fast growth buys you the right to lose money. Slow growth doesn't.</p>

      <p>BCG looked at 107 private B2B software companies and found only 9% under $30M of revenue cleared 40. Above $80M, 26% did.</p>

      <h2>Does a buyer care about EBITDA or growth?</h2>

      <p>Both, and the mix changes with size. A fast growing company under $50M gets priced on revenue. A slower one gets priced on EBITDA.</p>

      <p>KeyBanc's split shows the gap. Bootstrapped firms in the survey ran a 13% median EBITDA margin in 2025, and venture backed firms ran -13%. A buyer reads the first as a business and the second as a bet. If your growth has slowed below 20%, expect the conversation to move to EBITDA. My piece on <Link href="/blog/what-is-a-good-gross-margin-for-a-software-company-2026-12-14/">gross margin for software companies</Link> covers the line above it.</p>

      <h2>What should I fix first?</h2>

      <ol>
        <li>Pull last year's EBITDA and growth rate and add them. Write the score down.</li>
        <li>Place yourself in the table by ARR and note the gap to your band.</li>
        <li>Split operating costs into sales and marketing, research and development, and general and admin (G&amp;A).</li>
        <li>List every task in finance and support where someone retypes data between two systems.</li>
        <li>Check your <Link href="/blog/what-is-a-good-burn-multiple-for-saas-2026-12-11/">burn multiple</Link> so the cut doesn't stall growth.</li>
      </ol>

      <p>Step four is usually where G&amp;A hides, and at $20M it's safer to cut than sales. Development Corporate reports, from the same OPEXEngine data, that $500M to $1B firms cut sales and marketing by 15 points of revenue in 2025. When the fix means joining the ledger, billing and CRM, that's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist founders bring in to do that build, so the margin gain comes from the work going away, not from people working later.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology, sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I'm at my best getting a software company's numbers ready for a buyer, with the ledger, billing and bank wired into one live view of margin. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on where your margin is leaking, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 21 December 2026. OPEXEngine figures are as reported by Development Corporate, and KeyBanc figures as reported by SaaStr. Damodaran's figure is EBITDA over sales. The Rule of 40 sum is my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What does your growth plus margin add up to today?</p>

    </PageShell>
  );
}
