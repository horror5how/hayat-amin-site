import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "openai-presence-vs-sierra-2026-12-31";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-31";
const MOD = "2026-12-31";
const TITLE = "OpenAI Presence vs Sierra: Which Customer Service Agent Should You Buy?";
const DESC =
  "OpenAI Presence and Sierra both sell AI customer service agents, and neither publishes a price. What is known about cost, whether OpenAI will buy Sierra, and a sum to run on your own volume first, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in lapis, turquoise, rust and gold. A robed visitor with a glowing star lantern stands between two tall patterned doors, one turquoise and one rust, under a golden bell in a narrow arch.";

const SOURCES = [
  { name: "Why This Investor Thinks Sierra Could Help OpenAI Close Its Enterprise AI Gap With Anthropic, December 2026", publisher: "Stocktwits via Yahoo Finance", url: "https://finance.yahoo.com/technology/ai/articles/why-investor-thinks-sierra-could-070459594.html" },
  { name: "Introducing OpenAI Presence, 22 July 2026", publisher: "OpenAI", url: "https://openai.com/index/introducing-openai-presence/" },
  { name: "OpenAI tries the consulting path with Presence, 22 July 2026", publisher: "The Register", url: "https://www.theregister.com/ai-and-ml/2026/07/22/openai-tries-the-consulting-path-with-presence/5275867" },
  { name: "Building the digital front door, Series F announcement, November 2026", publisher: "Sierra", url: "https://sierra.ai/blog/series-f-30b" },
  { name: "Outcome-based pricing for AI agents", publisher: "Sierra", url: "https://sierra.ai/blog/outcome-based-pricing-for-ai-agents" },
  { name: "Sierra listing on AWS Marketplace", publisher: "Amazon Web Services", url: "https://aws.amazon.com/marketplace/pp/prodview-juxdqyapn54uo" },
  { name: "Unity, building Sierra agents as files in your own code store", publisher: "Sierra", url: "https://sierra.ai/blog/unity" },
  { name: "Sierra pricing, last checked by CostBench on 11 July 2026", publisher: "CostBench", url: "https://www.costbench.com/software/ai-customer-support-apis/sierra-ai/" },
  { name: "Fin pricing", publisher: "Fin", url: "https://fin.ai/pricing" },
];

const FAQ = [
  {
    q: "Is OpenAI buying Sierra?",
    a: "No deal has been announced as of 31 December 2026. Investor Jai Das of Sapphire Ventures said it wouldn't surprise him, and others have floated the idea. Bret Taylor, who co-founded Sierra, already chairs OpenAI's board.",
  },
  {
    q: "How much does Sierra AI cost?",
    a: "Sierra doesn't publish a price. CostBench reports a median of $275,000 a year, but from only three buyer reports. You pay mainly for agreed outcomes, such as a solved case, so ask for the rate, the annual minimum and the definition in writing.",
  },
  {
    q: "Who can I hire to set up an AI customer service agent?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. As a forward deployed engineer he connects the agent to your order, billing and support systems and checks the bill against the savings.",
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
      "about": "OpenAI Presence compared with Sierra for AI customer service: availability, pricing, who builds it, the acquisition speculation, and a cost per solved case sum",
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
      "name": "Two doors and one bell",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "openai presence vs sierra, sierra ai pricing, openai sierra acquisition, openai presence pricing, AI customer service agent, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "OpenAI Presence vs Sierra" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>OpenAI Presence vs Sierra: which should you buy?</h1>

      <p className="op-lede">Pick Sierra if you want an AI customer service agent live in weeks and a bill tied to solved cases. Pick OpenAI Presence if you're a large company that can get into its limited release. Below about 23,000 solved chats a month, check a tool with a public price first, at around $0.99 a case.</p>

      <p>This is for the CEO or COO deciding who answers the customers, and whether to buy an agent or hire someone to build it. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I look at this from the finance seat, and I build the connections between systems myself.</p>

      <h2>In short</h2>
      <ul>
        <li>OpenAI hasn't announced a deal to buy Sierra. An investor said this week that he wouldn't be surprised by one.</li>
        <li>Neither company publishes a price. Sierra's median contract is reported at $275,000 a year, from only three buyers.</li>
        <li>OpenAI sends its own forward deployed engineers to set up Presence, and you can't sign up for it online.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Two doors, one bell, and somebody has to answer it.</figcaption>
      </figure>

      <h2>How much volume do you need before Sierra makes sense?</h2>

      <p>About 23,000 solved chats a month, if the reported $275,000 a year is close to your quote. I compared it with Fin, a rival agent that publishes its price of $0.99 per outcome.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Solved chats a month</th><th>Fin at $0.99, per year</th><th>$275,000 contract, cost per solved chat</th></tr>
          </thead>
          <tbody>
            <tr><td>5,000</td><td>$59,400</td><td>$4.58</td></tr>
            <tr><td>10,000</td><td>$118,800</td><td>$2.29</td></tr>
            <tr><td>25,000</td><td>$297,000</td><td>$0.92</td></tr>
          </tbody>
        </table>
      </div>

      <p>To run it on your own quote, divide the yearly price by the chats you expect it to solve in a year. Then compare that with what one costs your team today. Phone costs more: Fin charges $1.99 for each voice outcome.</p>

      <p>It's a rough guide. Fin counts some handoffs to a person as outcomes, a Sierra contract can cover harder work such as a loan application, and I haven't tested any of the three.</p>

      <h2>What is the difference between OpenAI Presence and Sierra?</h2>

      <p>Sierra is a customer service specialist that charges for results. Presence is OpenAI's managed product for customer and internal work, scoped one company at a time.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th></th><th>OpenAI Presence</th><th>Sierra</th></tr>
          </thead>
          <tbody>
            <tr><td>Can you buy it today?</td><td>Eligible enterprise customers only</td><td>Yes, through its sales team</td></tr>
            <tr><td>Price</td><td>Set per deployment, none published</td><td>Mostly per agreed outcome, none published</td></tr>
            <tr><td>Who sets it up</td><td>OpenAI's engineers or a chosen partner</td><td>Sierra's agent development team</td></tr>
            <tr><td>Own claim</td><td>Solves 75% of calls to OpenAI's English phone line</td><td>Agents live in weeks</td></tr>
          </tbody>
        </table>
      </div>

      <p>Both claims come from the sellers. OpenAI's 75% is on its own phone line, with its own engineers next door. Don't put it in your budget.</p>

      <h2>Will OpenAI buy Sierra, and should you wait?</h2>

      <p>Nobody outside knows, and I wouldn't wait. Jai Das of Sapphire Ventures told The Information it &quot;wouldn't be surprising&quot; if OpenAI bought Sierra and its co-founder Bret Taylor became OpenAI's CEO. Taylor already chairs OpenAI's board. Sierra was valued at $30 billion in November.</p>

      <p>Write the contract as if your supplier could be sold. Ask for these four things:</p>

      <ol>
        <li>A right to leave if the company changes hands.</li>
        <li>A fixed price per outcome for the full term, with &quot;outcome&quot; defined in one sentence.</li>
        <li>A copy of your conversations, rules and test cases when you go. Sierra's Unity tool already keeps an agent as files in your own code store, so ask for it.</li>
        <li>No bill for a case that reopens within seven days.</li>
      </ol>

      <h2>Do you need to hire a forward deployed engineer as well?</h2>

      <p>Only if the agent has to act in systems that don't talk to each other. A forward deployed engineer (FDE) works inside your company and builds AI into the tools you already run. Both sellers help with setup, but someone on your side has to own the data and the rules.</p>

      <p>I'd do these five things this week, before any sales call:</p>

      <ol>
        <li>Export last month's support tickets and count the top five reasons people get in touch.</li>
        <li>Mark which ones need a second system, such as Shopify for the order or Stripe for the refund.</li>
        <li>Work out what one solved ticket costs you now: the team's monthly pay divided by tickets solved.</li>
        <li>Trial a tool with a public price on the simplest reason, and have a person check the first 100 answers.</li>
        <li>Take those numbers to Sierra or OpenAI and ask for a quote against them.</li>
      </ol>

      <p>If step 2 shows most tickets need three systems that aren't connected, a new agent will only apologise faster. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to join those systems first. My guide to <Link href="/blog/how-to-measure-ai-agent-accuracy-in-production-2026-12-28/">measuring agent accuracy</Link> covers the checks after launch, and <Link href="/blog/should-my-company-build-or-buy-its-ai-agents-2026-10-07/">build or buy</Link> covers the wider choice.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and been part of three FT 100 fastest growing listings. I'm at my best joining systems that don't talk to each other. Book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>. I work through my firm, <a href="https://beyondelevation.com" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>.</p>

      <p>If you want a second pair of eyes on a Sierra or OpenAI quote, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 31 December 2026. The Information&apos;s interview is quoted from the Stocktwits report. CostBench gathers prices from buyers and marks Sierra&apos;s as unverified. AWS Marketplace shows $1,000,000 for 12 months of Sierra but says the price is set by private offer, so I left it out of the sums. The per chat costs and the 23,000 break-even are my own arithmetic.</p>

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
