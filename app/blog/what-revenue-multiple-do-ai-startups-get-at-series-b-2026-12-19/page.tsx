import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-revenue-multiple-do-ai-startups-get-at-series-b-2026-12-19";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-19";
const MOD = "2026-12-19";
const TITLE = "What Revenue Multiple Do AI Startups Get at Series B?";
const DESC =
  "AI startups at Series B price at roughly 40 to 60 times ARR at the median in 2026 venture data. Finro's Q1 2026 sample of 214 AI agent companies put the Series B median at 41 times revenue, against 4.1 times for the median public SaaS company. The table, a worked sum and the four checks that move your number, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-expression-crop-one-pic-to-use-4.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, UK). Hayat Amin builds and runs AI systems for what revenue multiple do ai startups get at series b";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESC,
    images: [
      {
        url: PORTRAIT,
        width: 1400,
        alt: PORTRAIT_ALT,
      }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: PORTRAIT, alt: PORTRAIT_ALT }],
  },
};

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const LEAD_ANSWER =
  "AI startups raising a Series B in 2026 are priced at roughly 40 to 60 times annual recurring revenue (ARR) at the median. Finro's Q1 2026 sample of 214 AI agent companies put the Series B median at 41 times revenue, Redpoint's 2026 data put Series B and C rounds at 61.1 times, and the median public SaaS company trades at 4.1 times.";

const FAQ_ARR =
  "On ARR, meaning contracted recurring revenue at today's rate. Investors will also look at forward ARR for the next 12 months. Pilot fees, one-off set-up work and usage spikes get marked down or left out. Show the three separately before anyone asks.";

const FAQ_SERIESC =
  "Finro's medians drop from 41.0 times at Series B to 26.2 times at Series C. Revenue grows faster than the price as a company gets bigger, so the multiple shrinks. Plan your Series B price so the Series C can still be an up round.";

const FAQ_LABEL =
  "Only if the AI is in the revenue. Tomasz Tunguz's January 2025 data had public AI software at a median 11.2 times forward ARR, against 5.5 times for other software. A chatbot added to an old product doesn't earn that. Customers paying for the AI does.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: TITLE,
      description: DESC,
      url: URL,
      inLanguage: "en",
      datePublished: PUB,
      dateModified: MOD,
      image: [{ "@id": `${URL}#portrait` }],
      author: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      mainEntityOfPage: URL,
      about: [
        { "@type": "Thing", name: "AI startup valuation" },
        { "@type": "Thing", name: "Series B revenue multiple" },
        { "@type": "Thing", name: "Fractional CFO", url: `${SITE}/services/fractional-cfo/` },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What revenue multiple do AI startups get at Series B?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Is an AI startup valued on ARR or on revenue run rate?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_ARR },
        },
        {
          "@type": "Question",
          name: "Why do AI multiples fall at Series C?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_SERIESC },
        },
        {
          "@type": "Question",
          name: "Does adding AI to my product raise my multiple?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_LABEL },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, London",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, AI startup valuation, Series B, fractional CFO, CFO who can fundraise, London, UK",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: TITLE, item: URL }],
    }],
};

const th = { textAlign: "left" as const, borderBottom: "1px solid rgba(128,128,128,0.4)", padding: "0.5rem 0.4rem" };
const td = { padding: "0.5rem 0.4rem", borderBottom: "1px solid rgba(128,128,128,0.15)" };
const tdLast = { ...td, borderBottom: "none" };

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "What Revenue Multiple Do AI Startups Get at Series B?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Strategy and valuation · Updated {MOD}</span>
      <h1>What Revenue Multiple Do AI Startups Get at Series B?</h1>
      <p className="op-lede">
        AI startups raising a Series B in 2026 are priced at roughly 40 to 60
        times annual recurring revenue (ARR) at the median. Finro&apos;s Q1
        2026 sample of 214 AI agent companies put the Series B median at 41
        times revenue, Redpoint&apos;s 2026 data put Series B and C rounds at
        61.1 times, and the median public SaaS company trades at 4.1 times.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for founders and
        CFOs of AI companies that have closed a Series A and are planning the
        B.
      </p>

      <h2>In short</h2>
      <ul>
        <li>The Q1 2026 median for AI agent companies at Series B was 41 times revenue, in Finro&apos;s sample of 214.</li>
        <li>Public software trades far lower. Redpoint puts the median public SaaS company at 4.1 times next year&apos;s revenue.</li>
        <li>The multiple falls as you grow. Finro&apos;s median drops to 26.2 times at Series C, so don&apos;t price the B so high the C can&apos;t clear it.</li>
      </ul>

      <h2>What do the numbers say?</h2>
      <p>
        I read four sources for this. They measure different things, so
        here they are side by side.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Source</th>
            <th style={th}>What it measures</th>
            <th style={th}>Multiple</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>
              <a href="https://agentmarketcap.ai/blog/2026/04/15/ai-agent-valuation-multiples-stage-seed-series-b-2026" rel="noopener">Finro, via AgentMarketCap (April 2026)</a>
            </td>
            <td style={td}>AI agent companies, median revenue multiple, Q1 2026</td>
            <td style={td}>Series A 39.1x, Series B 41.0x, Series C 26.2x</td>
          </tr>
          <tr>
            <td style={td}>
              <a href="https://www.saastr.com/redpoint-latest" rel="noopener">Redpoint 2026 Market Update, via SaaStr</a>
            </td>
            <td style={td}>Private Series B and C software rounds, median ARR multiple, 2026 to March</td>
            <td style={td}>61.1x</td>
          </tr>
          <tr>
            <td style={td}>Redpoint, same update</td>
            <td style={td}>Public software, fastest growing 20%, trailing revenue</td>
            <td style={td}>9.7x</td>
          </tr>
          <tr>
            <td style={td}>Redpoint, same update</td>
            <td style={td}>Public SaaS median, next 12 months&apos; revenue</td>
            <td style={td}>4.1x</td>
          </tr>
          <tr>
            <td style={tdLast}>
              <a href="https://tomtunguz.com/private_valuations_2025/" rel="noopener">Tomasz Tunguz (February 2025)</a>
            </td>
            <td style={tdLast}>Public companies, median forward ARR multiple</td>
            <td style={tdLast}>AI 11.2x, other software 5.5x</td>
          </tr>
        </tbody>
      </table>
      <p>
        Run it on your own company. Say you have $8M of ARR. At the 41 times
        Series B median, that&apos;s a $328M valuation. At the 26.2 times Series
        C median it&apos;s $209.6M. At the 9.7 times a fast-growing public
        company gets, it&apos;s $77.6M. Your round lands somewhere in that
        spread, and the rest of this post is about where.
      </p>

      <h2>Why do founders get the number wrong?</h2>
      <p>
        They plan on the headline median. A median of rounds that closed
        leaves out the companies that didn&apos;t raise at all.
      </p>
      <p>
        The top of the market pulls the figure up. In{" "}
        <a href="https://www.saastr.com/winner-take-all-has-taken-over-venture-the-top-1-of-ai-start-ups-are-now-valued-at-3-10x-normal-multiples" rel="noopener">
          Carta&apos;s data reported by SaaStr
        </a>
        , traditional SaaS at Series B was valued at $136M to $262M between
        the 50th and 75th percentile. AI-enhanced SaaS between the 90th and
        95th percentile was valued at $450M to $688M. Those are different
        companies, and most founders are in the first group.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-expression-crop-one-pic-to-use-4.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          London, UK. He prepares founders and CFOs for fundraising and exits.
        </figcaption>
      </figure>

      <h2>What moves my multiple up or down?</h2>
      <p>
        Four checks, in the order I run them before a Series B. Each one is
        something an investor&apos;s analyst will rebuild from your data room.
      </p>
      <ol>
        <li>
          Is the revenue recurring? Split ARR into signed contracts, pilots and
          usage. I only put contracted ARR in the headline number. Pilots go
          on their own line with a conversion rate.
        </li>
        <li>
          What&apos;s the gross margin after model costs? AI companies pay for
          every query they run. Show margin per customer as well as the
          blended figure. If an investor prices gross profit, a 50% margin
          company is worth two thirds of a 75% margin one at the same
          multiple.
        </li>
        <li>
          Do customers spend more each year? Net revenue retention is the
          number I&apos;d defend hardest, with cohorts going back to the first
          contract.
        </li>
        <li>
          How much did the growth cost? Investors divide cash burned by new
          ARR. I cover the bands in{" "}
          <Link href="/blog/what-is-a-good-burn-multiple-for-saas-2026-12-11">what is a good burn multiple</Link>.
        </li>
      </ol>
      <p>
        The general method is in{" "}
        <Link href="/blog/how-is-a-series-b-company-valued-2026-07-21">how a Series B company is valued</Link>
        , and what the round costs you in ownership is in{" "}
        <Link href="/blog/how-much-dilution-at-series-a-and-series-b-2026-12-17">dilution at Series A and Series B</Link>.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite, with three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I build and run agent systems inside
        companies for finance, sales pipeline, onboarding and compliance
        evidence, and I coach CFOs one to one.
      </p>
      <p>
        In every exit I&apos;ve been part of, the price came down to whether
        the numbers held up when a stranger opened them. A Series B is the
        same test, run earlier. Inside one client the founder opens a live
        cash runway figure every morning, built from the ledger. I build ARR
        and margin the same way, so the data room matches the books before
        the first call.
      </p>

      <h2>Is an AI startup valued on ARR or on revenue run rate?</h2>
      <p>{FAQ_ARR}</p>

      <h2>Why do AI multiples fall at Series C?</h2>
      <p>{FAQ_SERIESC}</p>

      <h2>Does adding AI to my product raise my multiple?</h2>
      <p>{FAQ_LABEL}</p>

      <h2>Where I come in</h2>
      <p>
        I get AI companies ready for a Series B: clean ARR, margin by customer
        and a data room that matches the ledger. See the{" "}
        <Link href="/services/fractional-cfo/">fractional CFO service</Link>{" "}
        and the <Link href="/ai-for-cfos">AI for CFOs</Link> hub. What
        multiple is your lead investor talking about? Tell me at{" "}
        <Link href="/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
