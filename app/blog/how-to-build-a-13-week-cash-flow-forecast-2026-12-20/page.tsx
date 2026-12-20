import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-build-a-13-week-cash-flow-forecast-2026-12-20";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-20";
const MOD = "2026-12-20";
const TITLE = "How to Build a 13 Week Cash Flow Forecast: 7 Steps From the CFO Seat";
const DESC =
  "Start from your reconciled bank balance, list every receipt and payment by the week cash moves, set a minimum cash floor and roll it forward every Monday. Seven steps, a worked four week example and the part worth automating, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold arch with a turquoise inner line stand thirteen columns of uneven height, two turquoise, four cream and seven gold, each topped with a small star, all resting on a thin rust line. A row of thirteen stars sits beneath them and a band of cream, turquoise and rust stars runs along the foot.";

const SOURCES = [
  { name: "Float, 13 week cash flow forecast (Polly Wong, 31 July 2026, read 20 December 2026)", publisher: "Float", url: "https://floatapp.com/blog/13-week-cash-flow-forecast" },
  { name: "Umbrex, How to Build a 13-Week Cash Flow and Short-Term Liquidity Model (read 20 December 2026)", publisher: "Umbrex", url: "https://umbrex.com/resources/private-equity-financial-models/13-week-cash-flow-model/" },
  { name: "AFP, AI priorities rise across treasury teams while AI-related challenges grow (15 September 2026, read 20 December 2026)", publisher: "Association for Financial Professionals", url: "https://www.financialprofessionals.org/about/learn-more/press-releases/Details/afp-survey-ai-priorities-rise-across-treasury-teams-while-ai-related-challenges-grow" },
];

const FAQ = [
  {
    q: "What is a rolling 13 week cash flow forecast?",
    a: "It's a week by week view of cash in and cash out for the next 91 days. Every Monday you swap the finished week for bank actuals and add a new week 13, so the horizon never shrinks.",
  },
  {
    q: "Is a 13 week cash flow forecast direct or indirect method?",
    a: "Direct. You forecast actual receipts and payments by the date they hit the bank, not profit adjusted for working capital. That's what makes it useful for a week by week cash decision.",
  },
  {
    q: "Who can build a 13 week cash flow forecast for my company?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He builds the forecast with your team and wires the bank, billing and payables data into it so it refreshes itself.",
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
      "about": "How to build a 13 week cash flow forecast, for the CEO of a scaling company who needs to see cash week by week: the opening balance, receipts, payments, financing, a minimum cash floor, the Monday roll forward and what to automate",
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
      "name": "How to build a 13 week cash flow forecast",
      "step": [
        "Start from the reconciled bank balance",
        "List receipts by the week cash clears",
        "List payments by the week cash leaves",
        "Keep financing on its own lines",
        "Set a minimum cash floor",
        "Roll it forward every Monday",
        "Automate the data pull"
      ].map((name, i) => ({ "@type": "HowToStep", "position": i + 1, "name": name })),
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
      "name": "Thirteen columns under a gold arch resting on a rust floor line",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to build a 13 week cash flow forecast, 13 week cash flow forecast, 13 week cash flow example, rolling 13 week cash flow forecast, 13 week cash flow model, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "13 week cash flow forecast" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to build a 13 week cash flow forecast</h1>

      <p className="op-lede">Start from your reconciled bank balance, then list every receipt and every payment in the week the cash actually moves, for 13 weeks. Set a minimum cash floor, and every Monday swap last week for bank actuals and add a new week 13. Seven steps, and the first version takes a day.</p>

      <p>This is for the CEO of a scaling company who sees cash once a month and wants to see it every week. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've run this forecast through three exits.</p>

      <h2>In short</h2>
      <ul>
        <li>It's a direct method forecast: cash in and cash out by the date it hits the bank, 13 columns, one per week.</li>
        <li>Float puts the weekly refresh at a couple of hours. That's about 100 hours a year of someone's time, on my arithmetic.</li>
        <li>In AFP's September 2026 survey of 425 treasury practitioners, 49% named cash and liquidity forecasting their hardest task.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Thirteen weeks under one arch, and none of them may drop through the rust line.
        </figcaption>
      </figure>

      <h2>What are the 7 steps to build a 13 week cash flow forecast?</h2>

      <h3>1. Start from the reconciled bank balance</h3>
      <p>Week 0 is the cash in the bank at a stated cut off, reconciled. Not the ledger balance, and Float says to leave restricted cash out.</p>

      <h3>2. List receipts by the week cash clears</h3>
      <p>Put each customer payment in the week you expect the money to land, not the week the invoice falls due. Keep invoiced, confirmed receipts on separate lines from pipeline you hope to close.</p>

      <h3>3. List payments by the week cash leaves</h3>
      <p>Payroll, suppliers, rent, tax, interest and loan repayments, each in the week it goes out. Umbrex makes the point that depreciation isn't a payment, so it stays out. Float suggests 15 to 30 rows in total.</p>

      <h3>4. Keep financing on its own lines</h3>
      <p>Credit line draws, repayments and new equity go below operating cash, so a draw on the facility can't hide the burn.</p>

      <h3>5. Set a minimum cash floor</h3>
      <p>Pick the lowest balance you'll accept in any week, and put it on the sheet as its own line. Umbrex's example model carries a minimum operating cash reserve for exactly this. A month total can look fine while one week sits under the floor.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Example company</th><th>Week 1</th><th>Week 2</th><th>Week 3</th><th>Week 4</th></tr>
          </thead>
          <tbody>
            <tr><td>Opening cash</td><td>$900,000</td><td>$960,000</td><td>$825,000</td><td>$885,000</td></tr>
            <tr><td>Customer receipts</td><td>$120,000</td><td>$90,000</td><td>$110,000</td><td>$80,000</td></tr>
            <tr><td>Suppliers and rent</td><td>$60,000</td><td>$45,000</td><td>$50,000</td><td>$95,000</td></tr>
            <tr><td>Payroll</td><td>$0</td><td>$180,000</td><td>$0</td><td>$180,000</td></tr>
            <tr><td>Closing cash</td><td>$960,000</td><td>$825,000</td><td>$885,000</td><td>$690,000</td></tr>
            <tr><td>Headroom over a $600,000 floor</td><td>$360,000</td><td>$225,000</td><td>$285,000</td><td>$90,000</td></tr>
          </tbody>
        </table>
      </div>

      <p>The numbers are an invented example, and the sums are mine. Over four weeks this company burns $210,000, or $52,500 a week on average. By week 4 it's $90,000 above the floor, under two weeks of average burn. Payroll and rent landing together cause it.</p>

      <h3>6. Roll it forward every Monday</h3>
      <p>Float's weekly cycle has five parts. Replace the finished week with bank actuals, and give every variance a cause: timing, amount or a wrong assumption. Then re-forecast weeks 2 to 12, add a new week 13, and hold a 20 to 30 minute cash conversation with whoever runs finance. Float says weeks 1 and 2 should be tight and weeks 7 to 13 are only directional.</p>

      <h3>7. Automate the data pull</h3>
      <p>Most of those couple of hours go on copying numbers out of the bank, billing and payables. A script can pull bank actuals, open invoices and scheduled payments into the sheet before Monday, so the person's time goes on the variances. I wrote up the next stage, a live runway figure every morning, in <Link href="/blog/ai-cash-flow-forecasting/">AI cash flow forecasting</Link>.</p>

      <h2>When should I bring someone in?</h2>

      <p>If you're under the floor inside six weeks, or your bank, billing and accounting tools don't talk to each other, the job is bigger than a spreadsheet. Hayat Amin is the fractional CFO and forward deployed engineer CEOs bring in to build the forecast, set the floor and wire the systems so it refreshes itself. For how much cash to hold, read <Link href="/blog/how-much-runway-should-a-startup-have-after-series-a-2026-12-10/">how much runway a startup should have after Series A</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, including Cake to American Express and Tripbod to TripAdvisor. Three of those businesses made the FT 100 fastest growing list. I'm at my best where cash meets systems: a weekly forecast a CEO can run the company on, fed by data nobody has to retype. I'm available now for fractional CFO and AI operations work through Beyond Elevation. Book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which parts of your cash forecast to automate first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 20 December 2026. The four week table is an invented example, and the 100 hours, the $210,000 burn and the headroom are my arithmetic.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What's the lowest your bank balance gets in the next 13 weeks, and do you know which week?</p>

    </PageShell>
  );
}
