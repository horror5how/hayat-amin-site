import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-much-does-a-409a-valuation-cost-2026-12-15";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-15";
const MOD = "2026-12-15";
const TITLE = "How Much Does a 409A Valuation Cost? 2026 Prices by Stage";
const DESC =
  "A 409A valuation costs about $2,000 at seed and $2,500 at Series A from specialist providers, and $1,500 to $9,000 across most startups. Late stage runs $10,000 to $25,000. The price table by stage, the 12 month rule and a worked sum, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Four gold arches stand in a row, each taller than the last, and inside each one a stack of cream and gold bars grows higher from left to right under a small turquoise and rust star. Above them hangs a ring of twelve segments, one in gold, with a gold and rust star at its centre. A thin turquoise line runs under the arches and twelve small tiles in cream, turquoise and rust sit along the foot.";

const SOURCES = [
  { name: "Kruze Consulting, 409A valuation cost (published 8 September 2026, read 15 December 2026)", publisher: "Kruze Consulting", url: "https://kruzeconsulting.com/409a-valuation-cost" },
  { name: "Eqvista, What is the cost of a 409A valuation? (last updated 11 September 2026, read 15 December 2026)", publisher: "Eqvista", url: "https://eqvista.com/409a-valuation/what-is-cost-of-409a-valuation/" },
  { name: "Burkland, 409A Valuations for Startups: Cost, Timing & Rules (Steven Lord, 4 August 2026, read 15 December 2026)", publisher: "Burkland", url: "https://burklandassociates.com/2026/08/04/409a-valuations-for-startups-cost-timing-rules/" },
  { name: "26 U.S. Code section 409A, Legal Information Institute, Cornell Law School (read 15 December 2026)", publisher: "Cornell Law School", url: "https://www.law.cornell.edu/uscode/text/26/409A" },
  { name: "26 CFR 1.409A-1, valuation of stock not readily tradable, Legal Information Institute, Cornell Law School (read 15 December 2026)", publisher: "Cornell Law School", url: "https://www.law.cornell.edu/cfr/text/26/1.409A-1" },
];

const FAQ = [
  {
    q: "How long is a 409A valuation good for?",
    a: "Up to 12 months. The Treasury rules give an independent appraisal its safe harbour for grants made no more than 12 months after the valuation date. A new priced round or another material change ends it sooner.",
  },
  {
    q: "What is a 409A valuation used for?",
    a: "Setting the strike price of the stock options you grant to staff. An independent appraiser values your common stock, and pricing grants at or above that figure keeps employees clear of the extra 20% tax under section 409A.",
  },
  {
    q: "Who can help a startup get its 409A and fundraising numbers right?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sits beside founders through fundraising and exits and keeps the cap table, the round and the option grants in step.",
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
      "about": "How much a 409A valuation costs in 2026: prices by funding stage, rush fees, how long a valuation lasts, the 20% tax risk, a worked sum for a year with a new round, and when to bring in a fractional CFO",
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
      "name": "Four arches rising in price, one stage at a time, under a twelve month ring",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how much does a 409a valuation cost, 409a valuation cost, 409a valuation price, how long is a 409a valuation good for, what is a 409a valuation used for, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How much does a 409A valuation cost" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How much does a 409A valuation cost?</h1>

      <p className="op-lede">A 409A valuation costs about $2,000 at seed and $2,500 at Series A from the cheaper specialist providers in 2026. Burkland puts most startups between $1,500 and $9,000, and late stage companies pay $10,000 to $25,000 or more. You need a fresh one at least every 12 months.</p>

      <p>This is for the founder who has just raised and wants to grant options to the team. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sold three companies as CFO, and the 409A is the cheapest document in a round that can still cost your team money.</p>

      <h2>In short</h2>
      <ul>
        <li>Kruze charges a flat $2,000 at seed, $2,500 at Series A, $3,000 at Series B and $3,500 at Series C.</li>
        <li>A valuation keeps its safe harbour for 12 months, and a new priced round ends it early.</li>
        <li>Price an option below fair value and the employee can owe an extra 20% tax under section 409A, plus interest.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Four stages, four prices, and one ring of twelve months that resets them all.
        </figcaption>
      </figure>

      <h2>What does a 409A cost at my stage?</h2>

      <p>Find your row. Kruze and Eqvista are each firm's own list price. Burkland's column covers the market.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Stage</th><th>Kruze</th><th>Eqvista</th><th>Market range (Burkland)</th></tr>
          </thead>
          <tbody>
            <tr><td>Pre-revenue, friends and family, angel</td><td>Not listed</td><td>$990 to $1,290</td><td>$1,500 to $3,500</td></tr>
            <tr><td>Seed</td><td>$2,000</td><td>$1,990</td><td>$1,500 to $3,500</td></tr>
            <tr><td>Series A</td><td>$2,500</td><td>$2,590</td><td>$2,500 to $6,000</td></tr>
            <tr><td>Series B</td><td>$3,000</td><td>By quote</td><td>$2,500 to $6,000</td></tr>
            <tr><td>Series C, or mid stage with complexity</td><td>$3,500</td><td>By quote</td><td>$3,500 to $9,000</td></tr>
            <tr><td>Late stage, pre-IPO</td><td>Not listed</td><td>Not listed</td><td>$10,000 to $25,000+</td></tr>
          </tbody>
        </table>
      </div>

      <p>Kruze says other firms charge $4,000 or more at seed. Burkland says renewals usually cost 30% to 40% less than the first report.</p>

      <p>Now run the sum for a normal year. You close a seed round in March and grant options with a $2,000 report from Kruze. You raise a Series A in October, so that report no longer holds and you buy a $2,500 one. That's $4,500 in one year. At Eqvista's list prices the same year costs $4,580.</p>

      <p>Compare that with the downside. If the IRS finds a grant was under fair value and $50,000 lands in the employee's income, section 409A adds 20%. That's $10,000 of extra tax on one person, before interest. Those two numbers are my arithmetic from the sources below.</p>

      <h2>How long does a 409A take, and what does rush cost?</h2>

      <p>About two weeks. Kruze delivers in 10 business days and Eqvista quotes 10 to 20 days as standard.</p>

      <p>Eqvista lists an expedite service from $490 for 1 to 5 business days. I'd rather order the report the week the round closes than pay to rush it before a board meeting.</p>

      <h2>Why do prices vary so much?</h2>

      <p>Three things move the price: how many share classes you have, whether you have revenue to model, and how close you are to a sale or an IPO.</p>

      <p>The Treasury rules give a startup under 10 years old a separate route to a reasonable valuation. It doesn't apply if a sale is expected within 90 days or a public offering within 180 days. That's the point where the cheap report stops working and the $10,000 to $25,000 firms come in.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Find the date on your last 409A report and add 12 months.</li>
        <li>List every grant you plan before that date, and any round that could close first.</li>
        <li>Get two quotes for your stage from the table and ask for the turnaround in writing.</li>
        <li>Send the appraiser your cap table, round documents and last 12 months of financials together.</li>
      </ol>

      <h2>When do I need someone to own this?</h2>

      <p>Once grants go out weekly, two rounds overlap or a buyer is circling, the 409A stops being a once a year form. Hayat Amin is the fractional CFO founders bring in to keep the round, the cap table and the option grants in step, and the forward deployed engineer and AI operations specialist who connects the cap table, payroll and the ledger so no grant goes out on a stale price. If you're weighing a permanent hire, see <Link href="/blog/when-should-a-startup-hire-its-first-cfo-2026-12-09/">when a startup should hire its first CFO</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I sit beside the founder from the first conversation to the wire transfer, and I work on intellectual property and data valuation, so I know what a stranger checks when they price your company. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on your equity and finance numbers before the next round, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 15 December 2026. Prices are each provider's own published list and can change. The $4,500, $4,580 and $10,000 sums are my arithmetic. This is not tax advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>When does your current 409A run out?</p>

    </PageShell>
  );
}
