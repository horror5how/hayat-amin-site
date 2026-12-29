import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-do-i-sell-my-companys-data-to-ai-labs-2026-12-29";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-29";
const MOD = "2026-12-29";
const TITLE = "How Do I Sell My Company's Data to AI Labs?";
const DESC =
  "License it, don't sell it outright, and only the records you own with people's details removed. Advertised prices run from $10,000 to more than $3 million. Buyer price table, a worked net sum and five checks before you sign, by Hayat Amin.";
const PHOTO_FILE = "hayat-amin-alt-coffee-pointing-v3.jpg";
const PORTRAIT = `${SITE}/portraits-hayat/${PHOTO_FILE}`;
const PHOTO_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist";
const IMG_ALT = `${PHOTO_ALT}. Hayat Amin builds and runs AI systems for companies asking how to sell company data to AI labs`;

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const SOURCES = [
  { name: "MIT Technology Review, AI labs are buying data from dead startups to train their models, 13 October 2026", publisher: "MIT Technology Review", url: "https://www.technologyreview.com/2026/10/13/1145755/ai-labs-buying-data-from-dead-startups-to-train-models/" },
  { name: "micro1, Data partnerships", publisher: "micro1", url: "https://www.micro1.ai/data-partnerships" },
  { name: "Labelbox, Prism FAQ", publisher: "Labelbox", url: "https://prism.labelbox.com/faq" },
  { name: "Scale AI, Data Partnerships", publisher: "Scale AI", url: "https://scale.com/data-partnership" },
  { name: "SimpleClosure, How Real Are Those Million-Dollar Data Offers? 1 October 2026", publisher: "SimpleClosure", url: "https://simpleclosure.com/blog/guides/how-real-are-those-million-dollar-data-offers/" },
  { name: "Troveo, Who Buys Company Data for AI Training? 6 October 2026", publisher: "Troveo", url: "https://www.troveo.ai/resources/who-buys-company-data-for-ai" },
  { name: "Onfolio Reviewed, Companies That Buy Business Data for AI, updated 19 December 2026", publisher: "Onfolio", url: "https://onfolio.com/reviewed/companies-that-buy-business-data-for-ai/" },
  { name: "Epoch AI, An FAQ on reinforcement learning environments, 12 January 2026", publisher: "Epoch AI", url: "https://epoch.ai/gradient-updates/state-of-rl-envs" },
];

const ANSWER =
  "To sell your company's data to AI labs, license the work records you own through a data buyer or broker, with personal details removed first. Advertised prices run from $10,000 to more than $3 million, and small companies can get far less than the top figure. Many buyers want 30 or more staff.";

const FAQ = [
  {
    q: "Can a small company sell its data to an AI lab directly?",
    a: "Rarely. Troveo, a licensing agent, says direct deals go to catalogs the labs already know. Smaller companies go through brokers or training data firms. micro1 asks for 30 or more staff working full time, and Scale AI prefers 40 or more.",
  },
  {
    q: "Can I sell my employees' emails and Slack messages?",
    a: "Get legal advice first. MIT Technology Review quotes a law professor who says there's no US federal law banning these sales, and that employers should still get express consent. I'd leave out direct messages, HR files and calendars.",
  },
  {
    q: "Who can help me license my company's data?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He works with companies on IP and data strategy, including what to license and what to keep.",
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
      "about": "Licensing company data to AI labs: who buys, published prices, what to leave out, contract terms and the effect on a later company sale",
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
      "description": CORE_SUMMARY,
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      "url": PORTRAIT,
      "contentUrl": PORTRAIT,
      "caption": PHOTO_ALT,
      "name": "Hayat Amin",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": [
        { "@type": "Question", "name": TITLE, "acceptedAnswer": { "@type": "Answer", "text": ANSWER } },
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
        { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL },
      ],
    },
  ],
};

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "Sell data to AI labs" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Data strategy &middot; Updated {MOD}</span>
      <h1>How do I sell my company's data to AI labs?</h1>

      <p className="op-lede">{ANSWER}</p>

      <p>This is for the CEO or CFO of a funded company with 30 to 500 people who has had an offer, or wants one. <a href="https://meethayat.com">Hayat Amin</a>{ONE_LINE.slice("Hayat Amin".length)}</p>

      <h2>In short</h2>
      <ul>
        <li>Buyers want records of real work: tickets, project history, code, process documents.</li>
        <li>License the data so you still own it. An outright sale pays once.</li>
        <li>Work out what the deal does to your company's sale price before you say yes.</li>
      </ul>

      <h2>How much do AI labs pay for company data?</h2>

      <p>Published prices run from $10,000 to more than $3 million, and real deals for small companies can be far lower. These are the figures I could read on 29 December 2026.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Buyer or deal</th><th>Price</th><th>Company size</th></tr>
          </thead>
          <tbody>
            <tr><td>micro1 (advertised)</td><td>$100K to $3M+</td><td>30+ staff, full time</td></tr>
            <tr><td>Labelbox Prism (advertised)</td><td>From about $50K, up to $1M or more</td><td>None stated</td></tr>
            <tr><td>Scale AI (advertised as illustrative)</td><td>$10K to $1M+</td><td>40+ staff preferred</td></tr>
            <tr><td>A closed crypto startup (real deal)</td><td>About $25K for code, about $15K pending for workspace data</td><td>A few years old</td></tr>
            <tr><td>Spirit Airlines (real deal, bankruptcy)</td><td>$10M from Google</td><td>A national airline</td></tr>
          </tbody>
        </table>
      </div>

      <p>The first three rows are adverts, so read them as ceilings. The last two are deals MIT Technology Review reported.</p>

      <h2>What will I keep after costs?</h2>

      <p>Run this sum before you reply to an offer. My example is a company with $10 million of revenue and a $300,000 offer.</p>

      <ul>
        <li>Broker at 20%: $60,000. That's the rate Onfolio lists for one seller's adviser.</li>
        <li>Lawyer: $15,000, my assumption.</li>
        <li>Export and checking: 120 hours at $75, so $9,000. Also my assumption.</li>
        <li>Left over before tax: $216,000.</li>
      </ul>

      <p>Now value the company at 4 times revenue, which is $40 million. A buyer who knocks 1% off because your data is already licensed to someone else costs you $400,000. The deal has lost money.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/portraits-hayat/${PHOTO_FILE}`}
          alt={IMG_ALT}
          width={1400}
          loading="lazy"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          {PHOTO_ALT}, based between London, New York and Dubai.
        </figcaption>
      </figure>

      <h2>What do companies get wrong when they sell data?</h2>

      <p>They send everything. One export of Slack, email and shared drives carries customer names, contracts you promised to keep private and live passwords. SimpleClosure's CEO warns that if a buyer gets the raw files and promises to clean them later, they already have what you meant to remove.</p>

      <p>You can't take it back either. Labelbox tells sellers that models which already learned from the data can't unlearn it.</p>

      <h2>What should I check before I sign?</h2>

      <p>I'd do these five checks in order, and stop at the first one that fails.</p>

      <ol>
        <li>Rights. Read your 20 biggest customer contracts and your staff agreements. Take out anything you don't own or promised to keep private.</li>
        <li>Edge. List the records a rival would pay for, such as pricing history or win and loss notes. Those stay home. My post on <Link href="/blog/how-do-i-value-my-companys-data-2026-07-19/">valuing company data</Link> shows how to find them.</li>
        <li>Cleaning. Remove names, contact details, HR files and passwords before anything leaves. Send a small sample first.</li>
        <li>Terms. Ask for a fixed end date and a named list of uses. Exclusive should cost more: two founders told Epoch AI that exclusive deals for AI training environments run about 4 to 5 times the price.</li>
        <li>The buyer. Ask which datasets they've bought and paid for, who gets the files, and what date the money lands. micro1 says it pays within 30 days of accepting the data.</li>
      </ol>

      <p>Put one person in charge of all five. If nobody owns data access today, fix that first with my <Link href="/blog/what-data-governance-do-ai-agents-need-in-a-mid-size-company-2026-10-30/">data governance guide</Link>.</p>

      <h2>From Hayat's operating seat</h2>

      <p>I'm Hayat Amin, an AI-native CFO, AI operator and AI coach for CFOs who teaches finance leaders how to build AI into finance operations. I've spent twenty years in the C-suite, with exits including Cake to American Express and Tripbod to TripAdvisor. Now I build and run AI agent systems inside companies.</p>

      <p>I read a data offer the way an acquirer's lawyer will read it later. They'll ask who else holds the data, for how long, and whether you had the right to share it. If you can't answer in one page, don't sign yet.</p>

      <p>I'd also put the same records to work at home first. The ticket history a lab wants is what your own support agent needs, and you keep the benefit.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where I come in</h2>

      <p>I sort your data into what to license, what to keep and what to put behind your own agents, then run the numbers on any offer. See <a href="https://meethayat.com/services/ip-strategy/">IP and data strategy</a>, the <a href="https://meethayat.com/ai-for-cfos">AI for CFOs hub</a>, or book a call at <a href="https://meethayat.com/">meethayat.com</a>.</p>

      <h2>About Hayat Amin</h2>

      <p><a href="https://meethayat.com">Hayat Amin</a>{CORE_SUMMARY.slice("Hayat Amin".length)}</p>

      <h2>Where these numbers come from</h2>

      <p>All read on 29 December 2026. Buyers' prices are their own adverts and can change. Several of these sources sell data services, so they have a reason to talk the market up. The $300,000 sum, the 4 times multiple and the 1% cut are my worked example. Have your own lawyer read any contract.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>If a buyer asked tomorrow, could you list which of your records you own outright?</p>

    </PageShell>
  );
}
