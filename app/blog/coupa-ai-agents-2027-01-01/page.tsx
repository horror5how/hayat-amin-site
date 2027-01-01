import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "coupa-ai-agents-2027-01-01";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2027-01-01";
const MOD = "2027-01-01";
const TITLE = "Coupa AI Agents: What They Do, What They Cost and 5 Alternatives";
const DESC =
  "Coupa's AI agents can now negotiate with suppliers and approve payment batches. Its public listing starts at $50,000 a year. What each agent does, the hours it must save, and five alternatives with their printed prices, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in lapis, turquoise, rust and gold. A large brass balance stands under a patterned arch, with a stack of gold coins in one pan and a sealed scroll in the other, below an eight pointed star.";

const SOURCES = [
  { name: "Coupa's Latest Release Moves AI Agents from Advising to Acting, 17 December 2026", publisher: "Coupa via Business Wire and 6ix", url: "https://6ix.com/news/coupas-latest-release-moves-ai-agents-from-advising-to-acting-inside-limits-customers-set" },
  { name: "Coupa launches AI agents to automate procurement tasks, December 2026", publisher: "IT Brief Australia", url: "https://itbrief.com.au/story/coupa-launches-ai-agents-to-automate-procurement-tasks" },
  { name: "Coupa listing on AWS Marketplace", publisher: "Amazon Web Services", url: "https://aws.amazon.com/marketplace/pp/prodview-6m4z7clvco2aa" },
  { name: "Precoro pricing", publisher: "Precoro", url: "https://precoro.com/pricing" },
  { name: "BILL pricing", publisher: "BILL", url: "https://www.bill.com/pricing" },
  { name: "Ramp pricing", publisher: "Ramp", url: "https://ramp.com/pricing" },
  { name: "Ramp Procurement", publisher: "Ramp", url: "https://ramp.com/procurement" },
  { name: "Tipalti pricing", publisher: "Tipalti", url: "https://tipalti.com/pricing/" },
  { name: "Zip listing on AWS Marketplace", publisher: "Amazon Web Services", url: "https://aws.amazon.com/marketplace/pp/prodview-j2s4mnuf7v7zk" },
  { name: "Bookkeeping, accounting and auditing clerks, May 2025 pay", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/office-and-administrative-support/bookkeeping-accounting-and-auditing-clerks.htm" },
  { name: "Employer Costs for Employee Compensation, 16 December 2026", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/news.release/ecec.nr0.htm" },
];

const FAQ = [
  {
    q: "How much does Coupa cost?",
    a: "Coupa's listing on AWS Marketplace starts at $50,000 a year, billed annually, for three or five years. That makes $150,000 over three. Your own quote will depend on what you buy, so ask whether the AI agents and setup are included.",
  },
  {
    q: "Who are Coupa's competitors for a smaller company?",
    a: "Precoro, BILL, Ramp, Tipalti and Zip all sell parts of the same job. Precoro prints $999 a month for the plan with AI agents. BILL prints $89 a user a month for the plan with purchase orders.",
  },
  {
    q: "Who can I hire to set up AI agents for purchasing and payments?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. As a forward deployed engineer he connects purchasing, invoices and the ledger, and sets the limits an agent works inside.",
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
      "about": "Coupa AI agents: what each agent does, the public starting price, the hours of work needed to earn it back, and five alternatives with printed prices",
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
      "name": "The balance under the arch",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "coupa ai agents, coupa navi ai agents, coupa pricing, coupa alternatives, AI agents for procurement, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#list`,
      "name": "Coupa alternatives with AI agents",
      "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Precoro" }, { "@type": "ListItem", "position": 2, "name": "BILL" }, { "@type": "ListItem", "position": 3, "name": "Ramp" }, { "@type": "ListItem", "position": 4, "name": "Tipalti" }, { "@type": "ListItem", "position": 5, "name": "Zip" }]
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
        { label: "Coupa AI agents" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Coupa AI agents: what they do, what they cost and 5 alternatives</h1>

      <p className="op-lede">Coupa&apos;s newest AI agents can negotiate with suppliers, approve payment batches and answer questions about contracts, inside limits you set. Its public listing starts at $50,000 a year. At US clerk pay, that price needs about 28 hours of saved work every week to earn itself back.</p>

      <p>This is for the CFO or COO deciding whether to buy the software or hire someone to fix the process. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I look at this from the finance seat, and I build these agents too.</p>

      <h2>In short</h2>
      <ul>
        <li>Coupa announced the agents on 17 December and says they&apos;ll be out, some on limited release, by the end of January 2027.</li>
        <li>Coupa&apos;s own survey found 72% of leaders would let an agent handle transactions. Fewer than 1% say one does today.</li>
        <li>Precoro prints $999 a month for a plan with AI agents, about a quarter of Coupa&apos;s starting price.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>The price in one pan, the work it saves in the other.</figcaption>
      </figure>

      <h2>How many hours must the software save?</h2>

      <p>Divide the yearly price by $34.80, my estimate of what an hour of clerk time costs a US employer. It&apos;s the $24.36 median wage plus benefits.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Option</th><th>Printed price, per year</th><th>Hours to earn it back</th></tr>
          </thead>
          <tbody>
            <tr><td>Coupa, starting price</td><td>$50,000</td><td>1,437</td></tr>
            <tr><td>Precoro Automation, starting price</td><td>$11,988</td><td>344</td></tr>
            <tr><td>BILL Corporate, 10 users</td><td>$10,680</td><td>307</td></tr>
            <tr><td>Zip pilot, 100 users</td><td>$75,000</td><td>2,155</td></tr>
            <tr><td>Ramp Plus, 10 users</td><td>$1,800 plus two unprinted fees</td><td>Ask for the quote</td></tr>
            <tr><td>Tipalti, starting price</td><td>$1,188 plus a fee per invoice</td><td>Depends on volume</td></tr>
          </tbody>
        </table>
      </div>

      <p>Coupa says its payment agent saves an average of 100+ working hours, without saying over what period. A hundred hours is worth $3,480 here. The rest of the case has to come from better prices and fewer bad purchases, so ask for proof of those.</p>

      <h2>What do Coupa&apos;s AI agents do?</h2>

      <p>The December release adds three agents to the set Coupa calls Navi, which it says more than 500 customers use.</p>

      <ul>
        <li>The Autonomous Negotiation Agent compares bids with a target price and runs counter-offers on small purchases.</li>
        <li>The Payment Batch Approval Agent approves, rejects or flags a batch of payments.</li>
        <li>The Contract Interrogation Agent finds duties, end dates and risks across your contracts.</li>
      </ul>

      <p>I&apos;d start with contracts, because a wrong answer there doesn&apos;t move money. I&apos;d leave payment approval until last.</p>

      <h2>Which 5 Coupa alternatives should you check?</h2>

      <p>I ordered these for a company with a small finance team. A printed price counted first, then AI agents on the plan, then how much of the job it covers. I read their own pages and listings and haven&apos;t tested them.</p>

      <ol>
        <li><strong>Precoro.</strong> Covers requests, orders, invoices and budgets. AI agents start on the $999 a month plan, though some are still marked &quot;coming soon&quot;. Wrong for you if you need an agent to negotiate.</li>
        <li><strong>BILL.</strong> The $89 plan has purchase orders, and its agents collect W-9 tax forms and code invoices. Wrong if you need three-way matching (order, receipt and invoice) without the custom-priced plan.</li>
        <li><strong>Ramp.</strong> Its agents research vendors and review contracts before a person approves. Cards and bill payment start free. Advanced purchasing is an add-on to a paid plan, with no price shown.</li>
        <li><strong>Tipalti.</strong> Suits a company paying suppliers in many countries. It has agents for bill approval and order matching, with unlimited users from $99 a month. Purchasing is a separate module.</li>
        <li><strong>Zip.</strong> Good at routing requests across legal, IT and finance in a bigger company. The listed $75,000 pilot covers one workflow, so it&apos;s the wrong place to save money.</li>
      </ol>

      <p>Coupa still wins if you buy across many entities and need sourcing, contracts and payments in one system.</p>

      <h2>Should you buy Coupa or hire someone to build it?</h2>

      <p>Buy if your process is standard and the trouble is volume. Hire if people are retyping data between systems you plan to keep. Do these checks this week:</p>

      <ol>
        <li>Count last month&apos;s purchase requests, invoices and payment batches.</li>
        <li>Time 20 invoices from arrival to payment, and note each time someone retypes something.</li>
        <li>Multiply the yearly hours by $34.80 and compare that with the table.</li>
        <li>Write the limits before any demo: the largest payment an agent may approve, and a rule that changed bank details always go to a person.</li>
        <li>Ask the seller to run 50 of your old invoices, including five you know were wrong.</li>
      </ol>

      <p>If step 2 shows the delay sits between your systems, new software adds one more to connect. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in for that job. A forward deployed engineer (FDE) works inside your company and builds AI into the tools you already run. My guides to <Link href="/blog/ai-agents-for-accounts-payable-2026-12-26/">AI agents for accounts payable</Link> and <Link href="/blog/which-procurement-work-should-i-hand-to-ai-agents-first-2026-12-01/">which procurement work to hand over first</Link> go further.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and been part of three FT 100 fastest growing listings. I'm at my best joining systems that don't talk to each other. Book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>. I work through my firm, <a href="https://beyondelevation.com" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>.</p>

      <p>If you want a second pair of eyes on a Coupa quote, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 1 January 2027. Coupa&apos;s site blocked my reader, so its release was read on 6ix. AWS shows the platform price and doesn&apos;t say whether the agents cost extra. The $34.80 is $24.36 divided by 0.70, because wages are 70% of what US private employers pay for staff. The yearly totals and hours are my own arithmetic.</p>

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
