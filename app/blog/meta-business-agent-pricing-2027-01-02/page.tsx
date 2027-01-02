import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "meta-business-agent-pricing-2027-01-02";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2027-01-02";
const MOD = "2027-01-02";
const TITLE = "Meta Business Agent Pricing: What Each Customer Chat Costs";
const DESC =
  "Meta Business Agent is free to start in the WhatsApp Business app. On the WhatsApp API it costs $2 per million tokens, about 4 to 5 cents a reply. The cost per chat, the catch and a sum to run first, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in lapis, turquoise, rust and gold. One glowing lantern hangs under a patterned arch and sends sealed letters along golden threads to six lit windows, with piles of gold coins stacked beneath it.";

const SOURCES = [
  { name: "Pricing on the WhatsApp Business Platform", publisher: "Meta", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { name: "Pricing updates for Meta Business Agent, service and utility messages", publisher: "Meta", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
  { name: "Meta Business Agent overview and eligibility", publisher: "Meta", url: "https://developers.facebook.com/documentation/meta-business-agent/overview" },
  { name: "Meta Business Agent capabilities", publisher: "Meta", url: "https://developers.facebook.com/documentation/meta-business-agent/capabilities" },
  { name: "Be There for Every Customer With Meta Business Agent, June 2026", publisher: "Meta", url: "https://about.fb.com/news/2026/06/meta-business-agent/" },
  { name: "Introducing Meta One, September 2026", publisher: "Meta", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/" },
  { name: "WhatsApp rates by market, October 2026", publisher: "SleekFlow", url: "https://help.sleekflow.io/en_US/pricing" },
  { name: "Fin pricing", publisher: "Fin", url: "https://fin.ai/pricing" },
  { name: "Customer service representatives, May 2025 pay", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm" },
];

const FAQ = [
  {
    q: "Is Meta Business Agent free?",
    a: "It's free to start in the WhatsApp Business app, up to a limit Meta doesn't publish. Meta One plans from $14.99 a month add more replies. On the WhatsApp Business Platform it isn't free, and you pay $2 per million tokens.",
  },
  {
    q: "Does Meta charge twice for an AI reply on WhatsApp?",
    a: "No. One charge covers the AI and the delivery. If a person or another company's AI sends the reply, Meta charges for delivery only, after the first 1,000 such messages a month on each number.",
  },
  {
    q: "Who can I hire to connect Meta Business Agent to my systems?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. As a forward deployed engineer he connects the agent to your order, booking and customer records, and checks the bill against the savings.",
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
      "about": "Meta Business Agent pricing on WhatsApp: cost per reply and per chat, free use and Meta One plans, eligibility, and when a company needs an engineer to connect it",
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
      "name": "One lantern, many windows",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "meta business agent pricing, meta business agent whatsapp, is meta business agent free, meta one business plans, whatsapp ai agent cost, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Meta Business Agent Pricing" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Meta Business Agent pricing: what does each customer chat cost?</h1>

      <p className="op-lede">Meta Business Agent is free to start in the WhatsApp Business app. On the WhatsApp Business Platform, the version bigger companies connect to their own systems, it costs $2 per million tokens. Meta puts that at 4 to 5 cents a reply, so a ten reply chat costs 40 to 50 cents.</p>

      <p>This is for the CEO or COO deciding whether AI should answer customers on WhatsApp, and who sets it up. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I read the bill as a CFO, and I build the connections behind it myself.</p>

      <h2>In short</h2>
      <ul>
        <li>Meta charges for every reply the agent delivers, whether or not it solved the problem.</li>
        <li>A 50 cent chat costs the same as about 84 seconds of a US customer service worker&apos;s pay.</li>
        <li>The price is the easy part. The agent can&apos;t check an order until someone connects it to your order system.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>One lantern answers every window, and each letter has a price.</figcaption>
      </figure>

      <h2>How much will Meta Business Agent cost a month?</h2>

      <p>About $800 to $2,500 for 5,000 chats, depending on how long they run. A token is a small piece of text the AI reads or writes, and Meta says one reply uses 20,000 to 25,000 of them.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Chats a month</th><th>Simple chat, 4 replies</th><th>Complex chat, 10 replies</th></tr>
          </thead>
          <tbody>
            <tr><td>1,000</td><td>$160 to $200</td><td>$400 to $500</td></tr>
            <tr><td>5,000</td><td>$800 to $1,000</td><td>$2,000 to $2,500</td></tr>
            <tr><td>10,000</td><td>$1,600 to $2,000</td><td>$4,000 to $5,000</td></tr>
          </tbody>
        </table>
      </div>

      <p>Now divide by the share it solves. If a complex chat costs 50 cents and the agent solves 60% of them, each solved chat costs 83 cents, and your team still handles the other 40%.</p>

      <p>US customer service workers earned a median $21.53 an hour in May 2025. That&apos;s before taxes and benefits, so the agent is cheap if it finishes the job.</p>

      <h2>Is Meta Business Agent free?</h2>

      <p>Only to start, and only in Meta&apos;s own apps. The WhatsApp Business app includes some replies each month, but Meta doesn&apos;t say how many. More come with a Meta One plan:</p>

      <ul>
        <li>Essential, from $14.99 a month.</li>
        <li>Advanced, from $49.99 a month.</li>
        <li>Expert, from $149 a month, and Max, from $499 a month.</li>
      </ul>

      <p>Meta doesn&apos;t give a reply count for any of them, so you can&apos;t work out a cost per chat before you buy. Start on the free version and write down the day it runs out.</p>

      <h2>Is it cheaper than another AI agent?</h2>

      <p>Usually on short chats, and less often on long ones. Fin, a rival, charges $0.99 when it gets an outcome and nothing when it can&apos;t answer. At 5 cents each, Meta reaches $0.99 at about 20 replies, but it also charges for the chats it fails.</p>

      <p>With another company&apos;s AI, or a person typing, Meta adds a delivery fee. For US customers that&apos;s about a third of a cent a message, after 1,000 free ones a month on each number. It won&apos;t decide anything.</p>

      <p>Check the rules before the price. On the WhatsApp Business Platform, Meta shuts out finance, government, health, alcohol, gambling, over-the-counter drugs and matrimony. It also won&apos;t run on a number that already has another AI agent, and it doesn&apos;t reply to customers in some countries.</p>

      <h2>Do you need to hire someone to set it up?</h2>

      <p>Not for opening hours and delivery questions. You do if customers ask &quot;where&apos;s my order?&quot;, because the agent has to look that up in your systems. Meta calls these links connectors, and on the platform version someone technical has to build them.</p>

      <p>I&apos;d do these five things this week:</p>

      <ol>
        <li>Read your last 100 WhatsApp chats and count the replies in each one.</li>
        <li>Mark every chat that needed a second system, such as Shopify, your calendar or Stripe.</li>
        <li>Multiply your average replies by 5 cents, then by your monthly chats. That&apos;s your likely top bill.</li>
        <li>Ask whoever runs your WhatsApp account to check the number with Meta&apos;s eligibility tool.</li>
        <li>Send the agent 20 real questions through Meta&apos;s free test tool, and have a person mark the answers.</li>
      </ol>

      <p>If fewer than one chat in five needed a second system, set it up yourself. That cut-off is my judgement. Above it, the connections are the real project, and a forward deployed engineer (FDE), someone who works inside your company and builds AI into your tools, earns the fee. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in for that.</p>

      <p>My guides to <Link href="/blog/how-to-measure-ai-agent-accuracy-in-production-2026-12-28/">measuring agent accuracy</Link> and <Link href="/blog/openai-presence-vs-sierra-2026-12-31/">OpenAI Presence vs Sierra</Link> cover the checks after launch and the bigger products.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and been part of three FT 100 fastest growing listings. I'm at my best joining systems that don't talk to each other. Book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>. I work through my firm, <a href="https://beyondelevation.com" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>.</p>

      <p>If you want a second pair of eyes on your WhatsApp numbers, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 2 January 2027. I read the US delivery rate on SleekFlow&apos;s price page, not in Meta&apos;s own rate file, so check it there. SleekFlow sells WhatsApp software. I haven&apos;t tested the agent. The chat totals, the 20 reply comparison and the minutes of pay are my own arithmetic.</p>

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
