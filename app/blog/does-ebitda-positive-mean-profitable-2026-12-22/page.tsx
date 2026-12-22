import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "does-ebitda-positive-mean-profitable-2026-12-22";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-22";
const MOD = "2026-12-22";
const TITLE = "Does EBITDA positive mean profitable? The sum from EBITDA to net profit";
const DESC =
  "No. EBITDA leaves out interest, tax, depreciation and amortisation, so a company can be EBITDA positive and still lose money. Listed US internet software averages a 9.52% EBITDA margin and a -0.93% net margin. The worked sum and what to check, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Inside a rounded gold frame, a tall gold column stands on a cream line with a star above it. Three shorter blocks in turquoise, cream and turquoise step down to the right, and a rust block hangs below the line with a rust star beneath it. A row of stars runs along the foot.";

const SOURCES = [
  { name: "Aswath Damodaran, NYU Stern, operating and net margins by industry (US), data as of January 2026 (read 22 December 2026)", publisher: "NYU Stern School of Business", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html" },
  { name: "SEC staff, Non-GAAP Financial Measures Compliance and Disclosure Interpretations, Questions 103.01 and 103.02, as published on PwC Viewpoint (read 22 December 2026)", publisher: "PwC Viewpoint", url: "https://viewpoint.pwc.com/dt/us/en/sec/cdis/cdis_US/nongaap_financial_me__3_US/QUESTIONS_AND_ANSWERS_OF_GENERAL_APPLICABILITY/section_103_ebit_and_US.html" },
];

const FAQ = [
  {
    q: "Can you have positive EBITDA and negative net income?",
    a: "Yes. Interest, tax, depreciation and amortisation all sit below EBITDA. If they add up to more than EBITDA, net income is negative. Damodaran's 29 listed US internet software firms show it: 9.52% EBITDA margin, -0.93% net margin.",
  },
  {
    q: "What is the difference between EBITDA and net profit?",
    a: "Net profit is what is left after every cost, including interest and tax. EBITDA adds back interest, tax, depreciation and amortisation. Across 5,994 listed US firms, the gap averages 6.82 points of revenue.",
  },
  {
    q: "Who can help me get from EBITDA positive to profitable?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat to rebuild the bridge from EBITDA to cash, then builds the AI operations that keep it live.",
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
      "about": "Whether an EBITDA positive company is profitable, the bridge from EBITDA to net profit and cash, EBITDA and net margin by industry, and the checks a CEO runs before telling a board the company is profitable",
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
      "name": "A gold column above the line stepping down to a rust block below it",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "does ebitda positive mean profitable, ebitda positive vs profitable, positive ebitda negative net income, ebitda vs net profit, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Does EBITDA positive mean profitable" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Does EBITDA positive mean profitable?</h1>

      <p className="op-lede">No. EBITDA leaves out interest, tax, depreciation and amortisation, so a company can be EBITDA positive and still post a loss. The 29 listed US internet software firms in Damodaran's January 2026 data average a 9.52% EBITDA margin and a -0.93% net margin.</p>

      <p>This is for the CEO of a scaling company who has just been told the business is "EBITDA positive" and wants to know what that buys. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat across the table from buyers on three exits, and I've watched this word do a lot of work it hasn't earned.</p>

      <h2>In short</h2>
      <ul>
        <li>EBITDA means earnings before interest, taxes, depreciation and amortisation. It's a step on the way to profit, not profit.</li>
        <li>Across 5,994 listed US companies, EBITDA margin averages 16.56% and net margin 9.74%, a gap of 6.82 points.</li>
        <li>The SEC staff say EBITDA should be reconciled to net income. Ask for that bridge before you call the company profitable.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>A gold column of EBITDA, three steps of cost below it, and the loss that hangs under the line.</figcaption>
      </figure>

      <h2>How big is the gap between EBITDA and net profit?</h2>

      <p>It depends on the industry, and in some it decides whether you make money at all. Damodaran's January 2026 figures for listed US companies:</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Industry (firms)</th><th>EBITDA margin</th><th>Net margin</th><th>Gap, points</th></tr>
          </thead>
          <tbody>
            <tr><td>Software, internet (29)</td><td>9.52%</td><td>-0.93%</td><td>10.45</td></tr>
            <tr><td>Software, system and application (309)</td><td>35.93%</td><td>25.49%</td><td>10.44</td></tr>
            <tr><td>Healthcare information and technology (115)</td><td>20.50%</td><td>7.45%</td><td>13.05</td></tr>
            <tr><td>Computer services (64)</td><td>8.98%</td><td>4.45%</td><td>4.53</td></tr>
            <tr><td>Total market (5,994)</td><td>16.56%</td><td>9.74%</td><td>6.82</td></tr>
          </tbody>
        </table>
      </div>

      <p>The gap column is my own subtraction. Read the first row twice. A whole industry is EBITDA positive on average and loses money on average.</p>

      <h2>What sits between EBITDA and net profit?</h2>

      <p>Four lines, and each one is real money or a real cost. Here's a worked sum for an invented software company with $10M of revenue.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Line</th><th>Amount</th></tr>
          </thead>
          <tbody>
            <tr><td>EBITDA (8% margin)</td><td>$800,000</td></tr>
            <tr><td>Less depreciation and amortisation</td><td>-$500,000</td></tr>
            <tr><td>Less interest on $4M of debt at 12%</td><td>-$480,000</td></tr>
            <tr><td>Less tax</td><td>-$40,000</td></tr>
            <tr><td>Net profit</td><td>-$220,000</td></tr>
          </tbody>
        </table>
      </div>

      <p>So the board deck says "EBITDA positive, $800,000" and the accounts say a $220,000 loss. Both are true. Only one of them pays the lender.</p>

      <p>Cash can be worse again. If the team capitalised $700,000 of software development, that money left the bank but never touched EBITDA. Cash after interest and tax is then $800,000 less $700,000, $480,000 and $40,000, which is -$420,000. My <Link href="/blog/how-to-build-a-13-week-cash-flow-forecast-2026-12-20/">13 week cash flow forecast</Link> piece shows how to see that coming.</p>

      <h2>When is EBITDA positive still good news?</h2>

      <p>When it's on the way to profit, not instead of it. Turning EBITDA positive means the day to day business covers its own running costs. That's a real milestone for a company that was burning.</p>

      <p>It's weaker news when the gap is mostly interest, or when "adjusted EBITDA" adds back costs that come round every year. The SEC staff say a measure with extra adjustments shouldn't be called EBITDA at all. If yours has five add-backs, treat it as a pitch number. My piece on <Link href="/blog/what-is-a-good-ebitda-margin-for-a-software-company-2026-12-21/">a good EBITDA margin for software</Link> covers where yours should sit.</p>

      <h2>What should I check this week?</h2>

      <ol>
        <li>Ask for the bridge from net income up to EBITDA, line by line, for the last 12 months.</li>
        <li>List every add-back beyond the four letters in the name. Ask which ones happen every year.</li>
        <li>Find capitalised development in the cash flow statement, under investing.</li>
        <li>Put interest and debt repayments next to EBITDA. If they eat over half of it, say so to the board.</li>
        <li>Work out cash after all of the above. That's the number your runway runs on.</li>
      </ol>

      <p>If step one takes your team a week, the ledger, billing and bank don't talk to each other. That's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to wire those systems into one live bridge from EBITDA to cash, so nobody rebuilds it in a spreadsheet each month.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. I'm at my best turning the number a founder quotes into the number a buyer or lender will accept, with the ledger, billing and bank joined into one live view. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on what sits between your EBITDA and your cash, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 22 December 2026. Margins are Damodaran's, for listed US companies. The gap column and the worked sums use an invented company and are my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What does your bridge from EBITDA to cash look like today?</p>

    </PageShell>
  );
}
