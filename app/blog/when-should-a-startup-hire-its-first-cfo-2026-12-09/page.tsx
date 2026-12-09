import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "when-should-a-startup-hire-its-first-cfo-2026-12-09";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-09";
const MOD = "2026-12-09";
const TITLE = "When Should a Startup Hire Its First CFO? The Revenue Thresholds, Stage by Stage";
const DESC =
  "Most startups hire a first full time CFO between $10 million and $25 million in revenue, or about a year before a Series B. Before that, a fractional CFO from around $1 million to $3 million ARR. The threshold table, the signals and the cost sum. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold arch, a staircase of five steps rises from left to right, each step built from cream, turquoise and rust tiles and edged in gold. Above the top step floats a gold medallion holding a cream star on turquoise. Columns of cream and turquoise stars stand at both edges and a row of cream and rust stars runs under a gold ground line.";

const SOURCES = [
  { name: "CRV, When to hire a CFO: how to know the timing is right (19 June 2026, read 9 December 2026)", publisher: "CRV", url: "https://crv.com/content/when-to-hire-a-cfo" },
  { name: "HSG, When a startup should hire its first COO, CFO or CMO (23 June 2026, read 9 December 2026)", publisher: "HSG", url: "https://www.hsgcap.com/?p=3334" },
  { name: "Mercury, Timing your first finance hire, by Joyce Mackenzie Liu (updated 22 June 2026, read 9 December 2026)", publisher: "Mercury", url: "https://mercury.com/blog/how-to-make-startup-first-finance-hire" },
  { name: "SaaStr, Dear SaaStr: when should I hire a CFO?, by Jason Lemkin (read 9 December 2026)", publisher: "SaaStr", url: "https://www.saastr.com/dear-saastr-when-should-i-hire-a-cfo" },
  { name: "Pilot, Fractional CFO cost guide (18 August 2025, read 9 December 2026)", publisher: "Pilot", url: "https://pilot.com/blog/fractional-cfo-cost-guide" },
  { name: "Salary.com, Chief Financial Officer salary in the United States (as of 1 December 2026, read 9 December 2026)", publisher: "Salary.com", url: "https://www.salary.com/research/salary/benchmark/chief-financial-officer-salary" },
];

const FAQ = [
  {
    q: "When to hire a fractional CFO?",
    a: "CRV puts the window at $1 million to $3 million ARR. Mercury says to make a first finance hire when the CEO spends 5 or more hours a week on finance. Pilot prices pre Series A support at about $3,000 a month.",
  },
  {
    q: "Should I hire a VP Finance or a CFO first?",
    a: "Jason Lemkin at SaaStr says many companies need a VP Finance long before a traditional CFO, and puts a real VP Finance at $20 million raised. If the job is the next raise or a sale, you need CFO judgement, full time or fractional.",
  },
  {
    q: "Who is a fractional CFO who can also build the AI operations?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat for the raise or the exit and builds the finance automations himself, so the board numbers arrive without anyone retyping them.",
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
      "about": "When a venture backed startup should hire its first CFO, for the CEO who has just raised: revenue and ARR thresholds by stage, the signals that bring the hire forward, and the cost of fractional against full time",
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
      "name": "A staircase of five tiled steps under a gold arch, with a gold medallion above the top step",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "when should a startup hire its first cfo, when should a startup hire a cfo, when to hire a cfo, when to hire a fractional cfo, first cfo hire, fractional CFO, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "When should a startup hire its first CFO" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>When should a startup hire its first CFO?</h1>

      <p className="op-lede">Most startups hire their first full time CFO between $10 million and $25 million in revenue, or about a year before a Series B. Before that, a fractional CFO from around $1 million to $3 million ARR does the job for $5,000 to $8,000 a month, against a $439,302 median full time salary.</p>

      <p>This is for the CEO who has just raised a seed or Series A and is wondering who should own the numbers now. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat in the CFO seat through three exits, and I read every threshold below on its source page this morning.</p>

      <h2>In short</h2>
      <ul>
        <li>Under $500,000 ARR, a bookkeeper plus the founder is enough (CRV).</li>
        <li>From $1 million to $3 million ARR, a fractional CFO fits. CRV puts $8 million ARR as the point where decisions outpace a part timer.</li>
        <li>HSG puts the first full time CFO at $10 million to $25 million in revenue, or a year before a Series B.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Five steps, and the seat waiting at the top.
        </figcaption>
      </figure>

      <h2>What revenue should I be at before I hire a CFO?</h2>

      <p>There's no single number, but four published sources land close together, shown here by company size.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Where you are</th><th>Who owns finance</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Seed, under $500,000 ARR</td><td>Bookkeeper plus founder</td><td>CRV</td></tr>
            <tr><td>$1M to $2M revenue, or 20 paying B2B customers</td><td>First finance hire</td><td>Mercury</td></tr>
            <tr><td>$1M to $3M ARR</td><td>Fractional CFO</td><td>CRV</td></tr>
            <tr><td>About $2M ARR</td><td>Outsourced model starts to break, add a controller</td><td>SaaStr</td></tr>
            <tr><td>About $8M ARR</td><td>Decisions outpace a founder or part timer</td><td>CRV</td></tr>
            <tr><td>$10M to $25M revenue, or a year before Series B</td><td>First full time CFO</td><td>HSG</td></tr>
            <tr><td>Past $15M ARR with no finance leader</td><td>Risky</td><td>CRV</td></tr>
            <tr><td>$20M+ ARR, or $20M raised</td><td>CFO, or a real VP Finance</td><td>SaaStr</td></tr>
          </tbody>
        </table>
      </div>

      <p>On headcount, Jason Lemkin at SaaStr gives a rough rule of 1 strategic finance person for every 40 to 50 employees.</p>

      <h2>What signals mean I need one sooner?</h2>

      <p>These move the date forward. Most are from CRV's and Mercury's lists.</p>

      <ul>
        <li>The board asks questions your finance function can't answer.</li>
        <li>You can't produce a cash flow forecast you'd trust.</li>
        <li>You're in active investor conversations. CRV says allow 3 months of lead time before a raise.</li>
        <li>You move customer money, as a marketplace or fintech product does.</li>
        <li>You've gone from one country to several, with the currency and tax that brings.</li>
        <li>You, the CEO, spend 5 or more hours a week on finance (Mercury).</li>
      </ul>

      <p>Mercury's own late hire example shows the cost of waiting. A company that held off until $3 million ARR paid $40,000 to $60,000 for a restatement, after the founder spent 2 to 3 hours a day on finance for 18 months.</p>

      <h2>Is it cheaper to start fractional?</h2>

      <p>Yes, by a wide margin, until the work fills a full week. Pilot puts early and mid stage fractional CFOs at $5,000 to $8,000 a month. Salary.com puts the US CFO median at $439,302 a year.</p>

      <p>Run the sum. $5,000 to $8,000 a month is $60,000 to $96,000 a year. That's 14% to 22% of the full time median, before bonus, equity or benefits. In my experience the switch to full time makes sense when the fractional CFO is in every week and still the bottleneck, which is CRV's signal too.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Find your row in the table above, using trailing 12 month revenue.</li>
        <li>Count the hours you spent on finance last week. Over 5 means act now.</li>
        <li>Check how many days after month end your books close.</li>
        <li>Count the hours someone spends retyping numbers between the bank, billing and the accounting system.</li>
        <li>Put the date of your next raise or sale in the diary and count back 3 months.</li>
      </ol>

      <p>If your team keys the same numbers into three systems, any CFO you hire spends paid hours checking them. Hayat Amin is the fractional CFO and forward deployed engineer CEOs bring in when they need the raise run and the finance systems joined up so the numbers arrive on their own. More in <Link href="/blog/how-much-does-a-fractional-cfo-cost-per-month-2026-12-08/">how much a fractional CFO costs per month</Link> and <Link href="/blog/do-i-need-a-fractional-cfo-or-can-ai-run-my-finance/">do I need a fractional CFO or can AI run my finance</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. My exits include Cake to American Express and Tripbod to TripAdvisor, and three of those businesses made the FT 100 fastest growing list. I'm at my best as the first CFO a funded company brings in, running the raise while I build the AI operations underneath, so the board pack is live and not a month late. I'm available now for fractional CFO work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on what to automate in finance before you hire, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 9 December 2026. The percentage sums are my arithmetic. CRV is a venture capital firm, Pilot sells fractional CFO services and Mercury sells banking to startups.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which row of the table is your company on today?</p>

    </PageShell>
  );
}
