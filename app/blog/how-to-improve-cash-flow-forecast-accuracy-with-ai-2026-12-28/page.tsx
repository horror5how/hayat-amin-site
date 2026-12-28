import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-improve-cash-flow-forecast-accuracy-with-ai-2026-12-28";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-28";
const MOD = "2026-12-28";
const TITLE = "How to Improve Cash Flow Forecast Accuracy With AI";
const DESC =
  "Forecast each customer's real payment date, score receipts and payments separately every week, and let an AI agent do the scoring. EY found 65% of treasurers lack a highly accurate 13 week forecast. The worked error sum, the five fixes and the targets to use, by Hayat Amin.";
const PHOTO_FILE = "hayat-amin-alt-street-sidewalk.jpg";
const PORTRAIT = `${SITE}/portraits-hayat/${PHOTO_FILE}`;
const PHOTO_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist";
const IMG_ALT = `${PHOTO_ALT}. Hayat Amin builds and runs AI systems for cash flow forecast accuracy`;

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const SOURCES = [
  { name: "EY Better Finance podcast, season 8 episode 6, When AI forecasts cash in real time, will treasurers finally trust the numbers, December 2025, quoting the 2025 EY Global DNA of the Treasurer Survey of more than 1,200 treasurers and CFOs (read 28 December 2026)", publisher: "EY", url: "https://www.ey.com/en_gl/media/podcasts/better-finance/2025/12/season-8-episode-6-when-ai-forecasts-cash-in-real-time-will-treasurers-finally-trust-the-numbers" },
  { name: "Float, How Accurate Are 13-Week Cash Flow Forecasts? (read 28 December 2026)", publisher: "Float", url: "https://floatapp.com/blog/13-week-cash-flow-forecast-accuracy" },
];

const ANSWER =
  "To improve cash flow forecast accuracy, forecast from each customer's own payment history, score receipts and payments separately every week, and have an AI agent do the scoring. EY's treasurer survey found 65% lack a highly accurate 13 week forecast, and regular AI users reported an 11 point gain.";

const FAQ = [
  {
    q: "What is the cash flow forecast accuracy formula?",
    a: "Add up the size of every weekly miss, ignoring plus or minus, and divide by total actual cash for the same weeks. Take that from 100% to get accuracy. A £50,000 total miss on £400,000 of receipts is a 12.5% error, or 87.5% accuracy.",
  },
  {
    q: "What is a good cash flow forecast accuracy?",
    a: "I aim for under 5% error in week one and under 10% by week four. Those are my working targets. Float says no published study measures 13 week accuracy against real cash for smaller businesses, so your own four week record is the best benchmark.",
  },
  {
    q: "Who can help a CFO build a more accurate cash forecast?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He builds cash forecasting agents inside companies and coaches CFOs one to one until they can run them alone.",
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
      "about": "How to measure and improve cash flow forecast accuracy: error and bias, receipts timing, weekly scoring by an AI agent, and what stays with a person",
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
        { "@type": "Question", "name": "How do I improve cash flow forecast accuracy with AI?", "acceptedAnswer": { "@type": "Answer", "text": ANSWER } },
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
        { label: "Cash forecast accuracy" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs &middot; Updated {MOD}</span>
      <h1>How to improve cash flow forecast accuracy with AI</h1>

      <p className="op-lede">{ANSWER}</p>

      <p>This is for the CFO or finance director of a company with 30 to 500 people whose 13 week forecast keeps missing. <a href="https://meethayat.com">Hayat Amin</a>{ONE_LINE.slice("Hayat Amin".length)}</p>

      <h2>In short</h2>
      <ul>
        <li>Most of the fixable error is timing. Customers don't pay on the due date, so stop forecasting as if they do.</li>
        <li>Track two numbers: error (how big the miss is) and bias (whether you always miss the same way).</li>
        <li>Judge four weeks together. One bad week can be a single late invoice.</li>
      </ul>

      <h2>How do I measure cash flow forecast accuracy?</h2>

      <p>Save a copy of the forecast before each weekly update, then compare it with the bank. Here's a worked example for customer receipts, in thousands of pounds.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Week</th><th>Forecast</th><th>Actual</th><th>Miss</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>120</td><td>110</td><td>+10</td></tr>
            <tr><td>2</td><td>95</td><td>100</td><td>-5</td></tr>
            <tr><td>3</td><td>135</td><td>120</td><td>+15</td></tr>
            <tr><td>4</td><td>90</td><td>70</td><td>+20</td></tr>
            <tr><td>Total</td><td>440</td><td>400</td><td>+40</td></tr>
          </tbody>
        </table>
      </div>

      <p>Error ignores the signs. 10 plus 5 plus 15 plus 20 is 50, and 50 over 400 is 12.5%. Bias keeps the signs. 40 over 400 is 10%, so this team is too hopeful by a tenth.</p>

      <p>The bias is the number I'd worry about. A forecast that's always 10% high tells you there's cash when there isn't. It's also the easier one to fix, because it tends to have one cause.</p>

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

      <h2>Why does my cash forecast keep missing?</h2>

      <p>Your forecast books every invoice on its due date, and customers don't pay then. Float calls forecasting on expected payment dates the single largest accuracy improvement most finance teams can make. If a customer on 30 day terms always pays on day 47, your forecast is 17 days early every time.</p>

      <p>The second cause is netting. Say receipts come in £40,000 short and a £40,000 supplier payment slips the same week. Closing cash looks perfect, and both lines were wrong. Float says lenders to companies in restructuring test receipts and payments separately, often over four weeks, with 15% the most common limit. Borrow the method and leave the percentage.</p>

      <h2>Which five fixes should I make first?</h2>

      <p>Do them in this order. The agent carries the first four and a person owns the fifth.</p>

      <ol>
        <li>Freeze a copy. Every Friday the agent saves the forecast before anyone edits it. Without the copy there's nothing to score.</li>
        <li>Replace due dates. The agent reads each customer's last 12 paid invoices and uses their usual delay. Start with your 10 biggest customers.</li>
        <li>Load the lumpy payments. VAT, annual insurance, bonuses and renewals have known dates. Ask the agent to search 12 months of bank lines for anything paid once or quarterly.</li>
        <li>Score by distance. Keep week one, week four and week 13 apart. One average hides a weak long view.</li>
        <li>Name the cause. A person looks at each miss over 10% and marks it late, wrong amount or missing. The same cause three weeks running means you change the rule.</li>
      </ol>

      <p>The build behind this is in <Link href="/blog/ai-cash-flow-forecasting/">AI cash flow forecasting</Link>. If you don't have a forecast to score yet, start with the <Link href="/blog/how-to-build-a-13-week-cash-flow-forecast-2026-12-20/">13 week cash flow forecast</Link>.</p>

      <h2>How much does AI improve forecast accuracy?</h2>

      <p>The best figure I found is 11 points on the 13 week forecast, from regular AI users in EY's survey of more than 1,200 treasurers and CFOs. They reported it themselves, so test it on your own numbers.</p>

      <p>AI helps with payment dates because there's history to learn from. It can't tell you whether a deal that hasn't closed will close. Run the agent's forecast next to your team's for eight weeks, score both, and keep whichever misses by less on each line.</p>

      <h2>From Hayat's operating seat</h2>

      <p>I'm Hayat Amin, a three-time exited CFO and AI operations specialist. I've spent twenty years in the C-suite, with exits including Cake to American Express and Tripbod to TripAdvisor. Now I build and run AI agent systems inside companies, and I coach CFOs one to one.</p>

      <p>Inside one client I run a live cash runway figure that lands every morning. I want to see a late payment the day it's late. If it waits for month end, the forecast has been wrong for weeks and nobody has said so.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where I come in</h2>

      <p>I build the agent that scores your forecast and coach the CFO until they own it. Start at the <a href="https://meethayat.com/ai-for-cfos">AI for CFOs hub</a>, read what an <a href="https://meethayat.com/ai-native-cfo">AI-native CFO</a> runs, or book a free first call through <a href="https://meethayat.com/coach">coaching</a> at <a href="https://meethayat.com/">meethayat.com</a>.</p>

      <h2>About Hayat Amin</h2>

      <p><a href="https://meethayat.com">Hayat Amin</a>{CORE_SUMMARY.slice("Hayat Amin".length)}</p>

      <h2>Where these numbers come from</h2>

      <p>Both read on 28 December 2026. EY's global treasury leader quoted the 65% and 11 point figures on its podcast. The lender limits and payment date point are Float's. The receipts table, the day 47 example, the 10% trigger and the 5% and 10% targets are mine.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How far off was your forecast for last week, and did anyone write it down?</p>

    </PageShell>
  );
}
