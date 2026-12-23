import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-calculate-roi-for-ai-projects-2026-12-23";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-23";
const MOD = "2026-12-23";
const TITLE = "How to Calculate ROI for AI Projects: 6 Steps and a Worked Sum From the CFO Seat";
const DESC =
  "ROI for an AI project is the yearly value of the hours it saves, less what it costs, divided by what it costs. IBM found only 25% of AI initiatives delivered the ROI CEOs expected. The six steps, a worked sum and a kill line, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Inside a tall gold arch, a cream pillar holds a gold beam with a gold star at its pivot. On the left, a turquoise pan carries two rust blocks and rides high. On the right, a turquoise pan heaped with six gold stars sinks lower. A row of stars runs along the foot.";

const SOURCES = [
  { name: "IBM Institute for Business Value 2025 CEO Study, press release of 6 May 2025 (read 23 December 2026)", publisher: "IBM Newsroom", url: "https://newsroom.ibm.com/2025-05-06-ibm-study-ceos-double-down-on-ai-while-navigating-enterprise-hurdles" },
  { name: "MIT report: 95% of generative AI pilots at companies are failing, on MIT NANDA's The GenAI Divide: State of AI in Business 2025, 18 August 2025 (read 23 December 2026)", publisher: "Fortune", url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/" },
  { name: "Occupational Outlook Handbook, Accountants and Auditors, median pay May 2025 (read 23 December 2026)", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm" },
];

const STEPS = [
  "Pick one process and count the hours",
  "Price the hours at a real wage",
  "Write down every cost, one-off and running",
  "Decide how much of the work the AI will take",
  "Run the ROI and payback sums",
  "Set the kill line before you start",
];

const FAQ = [
  {
    q: "How do you calculate ROI on AI investment?",
    a: "Take the yearly value of what the AI saves or earns, subtract the yearly cost, and divide by that cost. Count year one with the build in it, then year two without.",
  },
  {
    q: "What is a good ROI for an AI project?",
    a: "Positive in year one and paid back inside 12 months is a sound bar for a process project. IBM's 2,000 CEOs said only 25% of their AI initiatives hit the ROI they expected, so plan for the low case.",
  },
  {
    q: "Who can I hire to work out the ROI of an AI project?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He builds the business case as a CFO, then builds the AI operations himself as a forward deployed engineer.",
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
      "about": "How to calculate ROI for an AI project before funding it: the formula, the hours and wage behind the benefit, the one-off and running costs, a sensitivity table, payback months and a kill line, for the CEO or COO deciding whether to fund an AI project or hire someone to build it",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "HowTo",
      "@id": `${URL}#steps`,
      "name": "How to calculate ROI for AI projects",
      "step": STEPS.map((name, i) => ({ "@type": "HowToStep", "position": i + 1, "name": name })),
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
      "name": "A balance under a gold arch, rust cost blocks rising, gold stars of return sinking",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to calculate roi for ai projects, how to calculate roi on ai investment, ai roi calculator, roi of ai projects, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How to calculate ROI for AI projects" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to calculate ROI for AI projects</h1>

      <p className="op-lede">ROI for an AI project is the yearly value of the hours it saves, less what it costs you, divided by what it costs you. Work it out before you fund it, because IBM's survey of 2,000 CEOs found only 25% of AI initiatives delivered the ROI they expected.</p>

      <p>This is for the CEO or COO who must say yes or no to an AI project this quarter. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've signed off business cases as a CFO for twenty years, and now I build the AI operations those cases promise.</p>

      <h2>In short</h2>
      <ul>
        <li>ROI = (yearly benefit minus yearly cost) divided by yearly cost, for year one and year two.</li>
        <li>The benefit is hours times a wage. The BLS puts the median US accountant at $40.23 an hour (May 2025).</li>
        <li>The share of the work the AI takes decides the answer. Test 30%, 60% and 90% before you sign.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>A balance under a gold arch: the cost blocks ride high once the stars of return outweigh them.</figcaption>
      </figure>

      <h2>What does the sum look like on a real process?</h2>

      <p>Here's an invented company. Four people in finance each spend 10 hours a week retyping supplier invoices into the ledger. That's 1,920 hours a year over 48 working weeks. At $40.23 an hour, it costs $77,242 in wages.</p>

      <p>Say the build costs $30,000 once and running it costs $1,000 a month. Year one cost is $42,000. Three levels of success give three answers:</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Share of work the AI takes</th><th>Hours saved a year</th><th>Yearly benefit</th><th>Year one ROI</th><th>Payback</th></tr>
          </thead>
          <tbody>
            <tr><td>30%</td><td>576</td><td>$23,172</td><td>-45%</td><td>32 months</td></tr>
            <tr><td>60%</td><td>1,152</td><td>$46,345</td><td>10%</td><td>10.5 months</td></tr>
            <tr><td>90%</td><td>1,728</td><td>$69,517</td><td>66%</td><td>6.3 months</td></tr>
          </tbody>
        </table>
      </div>

      <p>At 60%, year two costs $12,000, so ROI that year is 286%. All of this is my arithmetic on made-up inputs, so swap in your own quotes and hours.</p>

      <h2>What are the 6 steps to calculate ROI for an AI project?</h2>

      <h3>1. Pick one process and count the hours</h3>
      <p>Choose one process, such as invoice entry. Ask the people doing it to log their hours for two weeks. Guesses run high or low, and the log doesn't.</p>

      <h3>2. Price the hours at a real wage</h3>
      <p>Use what you pay, or the BLS median for the role. Wages leave out benefits, which keeps the sum on the safe side.</p>

      <h3>3. Write down every cost, one-off and running</h3>
      <p>Build, licences, model usage, data clean-up and the person who checks the output each week. Most business cases forget that last one.</p>

      <h3>4. Decide how much of the work the AI will take</h3>
      <p>Run three rows, like the table above. If the deal only works at 90%, it doesn't work.</p>

      <h3>5. Run the ROI and payback sums</h3>
      <p>ROI is benefit less cost, over cost. Payback is the one-off cost over the monthly net saving. Show the board both, for year one and year two.</p>

      <h3>6. Set the kill line before you start</h3>
      <p>Write down the 90 day number that means stop, such as hours saved below the 30% row. Then measure it. My piece on <Link href="/blog/how-do-i-measure-roi-on-ai-agents-2026-08-27/">measuring ROI on AI agents</Link> covers the tracking once it's live.</p>

      <h2>Why do most AI projects miss their ROI?</h2>

      <p>Most miss because the systems underneath don't talk to each other. Half of IBM's CEOs said fast AI spending had left them with disconnected technology. MIT NANDA's 2025 report found 95% of generative AI pilots showed little or no measurable profit impact.</p>

      <p>The same MIT work found tools bought from specialist vendors succeed about 67% of the time, and internal builds about a third as often. In step 3, price the work of joining your systems as well as the model.</p>

      <h2>When should I bring someone in?</h2>

      <p>Do steps 1 to 5 this week on one process. If the hours are real and the 60% row pays back inside a year, it's worth building. If nobody can say where the data lives, that's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to price the case as a CFO, wire the ledger, billing and inbox together, and hit the number.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology, sold three companies as chief financial officer and been part of three FT 100 fastest growing listings. I'm at my best where a business case meets the build: the sum a board signs, and the joined-up systems that make it come true. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which AI project pays back first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 23 December 2026. The company, hours, build cost and running cost in the worked sum are invented, and the sums are my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

    </PageShell>
  );
}
