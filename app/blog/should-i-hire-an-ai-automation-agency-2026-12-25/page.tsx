import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "should-i-hire-an-ai-automation-agency-2026-12-25";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-25";
const MOD = "2026-12-25";
const TITLE = "Should I Hire an AI Automation Agency? Costs, Fit and the Handover Test";
const DESC =
  "Hire an AI automation agency for a defined workflow between tools you already use, with a named owner after handover. Budget $2,500 to $15,000 setup and $500 to $5,000 a month. Year one cost table and a five point test, by Hayat Amin.";
const PHOTO_FILE = "hayat-amin-pick-coffee-talking-v3.jpg";
const PORTRAIT = `${SITE}/portraits-hayat/${PHOTO_FILE}`;
const PHOTO_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, United Kingdom)";
const IMG_ALT = `${PHOTO_ALT}. Hayat Amin builds and runs AI systems for should i hire an ai automation agency`;

const SOURCES = [
  { name: "Digital Agency Network, AI Agency Pricing Guide, Berfin Cezim, published 19 January 2026 (read 25 December 2026)", publisher: "Digital Agency Network", url: "https://digitalagencynetwork.com/ai-agency-pricing/" },
  { name: "Clutch, AI Pricing Guide, updated 21 September 2026, from verified client reviews (read 25 December 2026)", publisher: "Clutch", url: "https://clutch.co/developers/artificial-intelligence/pricing" },
];

const ANSWER =
  "Hire an AI automation agency when the job is a defined workflow between tools you already use, such as routing leads or chasing invoices, and you can name who on your team runs it after handover. Budget a $2,500 to $15,000 setup and $500 to $5,000 a month to keep it running, per Digital Agency Network's 2026 guide.";

const FAQ = [
  {
    q: "How much does an AI automation agency charge?",
    a: "Digital Agency Network's 2026 guide puts an AI automation setup at $2,500 to $15,000 or more, plus $500 to $5,000 or more a month for monitoring. Clutch says most AI development projects cost $10,000 to $49,999, at $25 to $49 an hour.",
  },
  {
    q: "Is an AI automation agency worth it for a small business?",
    a: "Yes, if the workflow saves more hours than the retainer costs. Don't price the setup alone, it's the year that counts. A $5,000 build with a $1,000 monthly retainer is $17,000 in year one. Divide that by the hours it'll save and you've got your cost per hour.",
  },
  {
    q: "Who can build and run AI inside my company instead of an agency?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He's an AI operator who builds AI agent systems inside a company's own finance and operations, hands them to a named owner and runs them after go-live.",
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
    images: [{ url: PORTRAIT, alt: PHOTO_ALT }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [{ url: PORTRAIT, alt: PHOTO_ALT }] },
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
      "image": [{ "@id": `${URL}#portrait` }],
      "author": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "mainEntityOfPage": URL,
      "about": "Deciding when a company should hire an AI automation agency, what one costs in year one, and when an AI operator who builds inside the company fits better",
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
      "jobTitle": "CFO and AI operations specialist",
      "url": "https://meethayat.com",
      "sameAs": ["https://meethayat.com", "https://www.linkedin.com/in/hayatamin"],
      "description": "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai."
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      "url": PORTRAIT,
      "contentUrl": PORTRAIT,
      "caption": PHOTO_ALT,
      "name": "Hayat Amin in London",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "contentLocation": { "@type": "Place", "name": "London, United Kingdom" }
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": [
        { "@type": "Question", "name": "Should I hire an AI automation agency?", "acceptedAnswer": { "@type": "Answer", "text": ANSWER } },
        ...FAQ.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      ],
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
        { label: "Should I hire an AI automation agency" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Should I hire an AI automation agency?</h1>

      <p className="op-lede">Hire an AI automation agency when the job is a defined workflow between tools you already use, such as routing leads or chasing invoices, and you can name who on your team runs it after handover. Budget a $2,500 to $15,000 setup and $500 to $5,000 a month to keep it running, per Digital Agency Network&apos;s 2026 guide.</p>

      <p>This is for the CEO or COO of a company with 30 to 500 people who has an agency proposal open and wants to know if it&apos;s the right buy. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I&apos;ve run finance for twenty years and I now build AI systems inside companies myself, so I know both sides of the handover.</p>

      <h2>In short</h2>
      <ul>
        <li>An agency fits a workflow that moves data between tools you own. It fits badly when the job needs judgment on money or customers.</li>
        <li>Digital Agency Network puts setup at $2,500 to $15,000 or more and monitoring at $500 to $5,000 or more a month.</li>
        <li>Price the year, not the build. At mid-range figures the retainer costs more than the setup by month 5.</li>
      </ul>

      <h2>Why do agency builds stop working after handover?</h2>

      <p>Because nobody inside the company owns them. The agency builds the workflow, runs a demo, sends the invoice and moves to the next client. Three months later an app updates its fields, the workflow breaks quietly and nobody notices for weeks.</p>

      <p>The fault usually sits with the buyer. I&apos;ve seen companies sign for a build without naming who reads the error log on a Monday. If you can&apos;t name that person before you sign, you&apos;re buying a demo.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/portraits-hayat/${PHOTO_FILE}`}
          alt={IMG_ALT}
          width={1400}
          loading="lazy"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in London, UK.
        </figcaption>
      </figure>

      <h2>What does an AI automation agency cost in year one?</h2>

      <p>Add the setup to twelve months of retainer. That&apos;s the number to compare against the hours the workflow saves.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Quote</th><th>Setup</th><th>Monthly retainer</th><th>Year one total</th></tr>
          </thead>
          <tbody>
            <tr><td>Low end</td><td>$2,500</td><td>$500</td><td>$8,500</td></tr>
            <tr><td>Mid-range</td><td>$8,000</td><td>$2,000</td><td>$32,000</td></tr>
            <tr><td>Top of the published range</td><td>$15,000</td><td>$5,000</td><td>$75,000</td></tr>
          </tbody>
        </table>
      </div>

      <p>The low and top rows use the ends of Digital Agency Network&apos;s published ranges. The mid row is my own example inside them. At $8,000 setup and $2,000 a month, the retainer passes the setup fee in month 5. For a wider check, Clutch says most AI development projects cost $10,000 to $49,999, with an average of $120,594.55 pulled up by big jobs.</p>

      <p>Now run your side. If the workflow saves 10 hours a week, that&apos;s 520 hours a year. At the mid-range total of $32,000, you&apos;re paying about $62 for each hour saved. If a person on your team costs less than that per hour, the agency loses.</p>

      <h2>How do I know if an agency is the right fit?</h2>

      <p>I run five checks before anyone signs. If a proposal fails two of them, I don&apos;t sign it.</p>

      <ol>
        <li>Is the job a workflow between tools you own? A website form into the CRM, a reminder email when an invoice is 7 days late, a ticket sorted by topic. Those suit an agency.</li>
        <li>Does it touch money or a customer decision? Paying a supplier, setting credit terms or posting to the ledger needs a sign-off rule and someone inside who owns the outcome.</li>
        <li>Who owns it after handover? Name one person and give them 2 hours a week to read the run log and fix small breaks.</li>
        <li>Who holds the accounts? The automation accounts, the API keys and the prompts sit in your company&apos;s name, with a 30 day handover written into the contract.</li>
        <li>What number moves, by when? One sentence, such as &ldquo;invoice chasing drops from 6 hours a week to 1 by the end of March&rdquo;.</li>
      </ol>

      <p>If the job fails check 2, you need someone who builds inside the company. I set out that role in <Link href="/blog/what-is-an-ai-operator-and-does-my-company-need-one-2026-11-25/">what an AI operator is</Link>. For advisers rather than builders, read <Link href="/blog/how-to-hire-an-ai-consultant-2026-12-06/">how to hire an AI consultant</Link> and <Link href="/blog/how-much-does-an-ai-consultant-cost-2026-12-15/">what an AI consultant costs</Link>.</p>

      <h2>From Hayat&apos;s operating seat</h2>

      <p>I&apos;m Hayat Amin, a three-time exited CFO and AI operations specialist. I spent twenty years running finance and strategy in fast growing technology companies, and my exits include Cake to American Express and Tripbod to TripAdvisor. Now I build and run AI agent systems inside companies: overnight pipeline research, a live cash runway figure every morning, onboarding in the joiner&apos;s own language. I also coach CFOs one to one.</p>

      <p>The runway figure shows where the agency line sits. Pulling the bank balance into a sheet each morning is agency work. Deciding which payments move when cash drops below 6 months is not, because a person has to sign it off. That&apos;s why I write the sign-off rule down before I build anything, and a named person in finance owns it.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where I come in</h2>

      <p>If your workflow passes all five checks, hire a good agency and hold them to the contract. If it touches money, customers or the ledger, that&apos;s the work I build and run inside companies. See how at <a href="https://meethayat.com/services/ai-agent-operator/">meethayat.com/services/ai-agent-operator</a>, start at <a href="https://meethayat.com/">meethayat.com</a>, or, if you run finance, read the <a href="https://meethayat.com/ai-for-cfos">AI for CFOs hub</a>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <h2>Where these numbers come from</h2>

      <p>All read on 25 December 2026. The setup and retainer ranges are from Digital Agency Network&apos;s AI agency pricing guide. The project ranges and hourly rate are from Clutch&apos;s client reviews. The year one totals, the mid-range example and the cost per hour saved are my arithmetic.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which workflow would you hand to an agency first?</p>

    </PageShell>
  );
}
