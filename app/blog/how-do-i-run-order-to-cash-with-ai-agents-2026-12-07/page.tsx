import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-do-i-run-order-to-cash-with-ai-agents-2026-12-07";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-07";
const MOD = "2026-12-07";
const TITLE = "How Do I Run Order to Cash With AI Agents?";
const DESC =
  "Run order to cash with AI agents by handing them the matching and chasing work first (cash application, collections reminders, invoice checks) and keeping credit limits, write-offs and disputes with a named person. The 5 steps, the thresholds and what stays human, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portrait-newyork.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (New York, US). Hayat Amin builds and runs AI systems for how do i run order to cash with ai agents";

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
        height: 1400,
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
  "To run order to cash with AI agents, hand them the matching and chasing first: cash application, invoice checks before they go out, and collections reminders, each with a named owner and a stop switch. Keep credit limits, write-offs, disputes and anything that changes what a customer owes with a person, and expect 60 to 90 days before the first two agents run without daily checking.";

const FAQ_CUSTOMERS =
  "Not if you set it up properly. I keep the first 2 reminders polite and factual, sent from a real person's name with the invoice attached, and the agent stops chasing the moment a customer replies with anything other than a payment date. That reply goes to a person the same day. Customers notice late, vague or wrong chasers. A correct reminder on day 3 with the right PDF attached tends to read better than the one your team sent on day 40.";

const FAQ_ERP =
  "No. The agent reads from and writes to the ledger and the bank feed you already have, through their APIs or a daily export if there's no API. Xero, NetSuite, QuickBooks and Sage all expose invoices and payments. What you do need is clean customer master data: one record per customer, the right billing contact and the payment terms written down. In most companies I walk into, fixing that takes 2 to 3 weeks and it's the slowest part of the build.";

const FAQ_DSO =
  "In the companies I've run this in, days sales outstanding usually comes down by 5 to 15 days over the first 2 quarters. Most of that doesn't come from clever prediction. It comes from invoices going out right the first time, reminders going out on the day they're due instead of when someone remembers, and disputes reaching a person in hours instead of weeks. If your DSO is already under 35 days, the gain is smaller and the time saved is the main win.";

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
        { "@type": "Thing", name: "Order to cash" },
        { "@type": "Thing", name: "AI agents for accounts receivable and collections" },
        { "@type": "Thing", name: "AI agent operator", url: `${SITE}/services/ai-agent-operator/` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I run order to cash with AI agents?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Will AI collections agents upset my customers?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_CUSTOMERS },
        },
        {
          "@type": "Question",
          name: "Do I need a new ERP to run order to cash with AI agents?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_ERP },
        },
        {
          "@type": "Question",
          name: "How much can AI agents reduce DSO?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_DSO },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, New York",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, order to cash, AI agents, collections, cash application, AI operator, CFO who does AI operations, New York",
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
        { label: "How Do I Run Order to Cash With AI Agents?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI operator · Updated {MOD}</span>
      <h1>How Do I Run Order to Cash With AI Agents?</h1>
      <p className="op-lede">
        To run order to cash with AI agents, hand them the matching and
        chasing first: cash application, invoice checks before they go out,
        and collections reminders, each with a named owner and a stop switch.
        Keep credit limits, write-offs, disputes and anything that changes
        what a customer owes with a person, and expect 60 to 90 days before
        the first two agents run without daily checking.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)}
      </p>

      <h2>Most companies start at the wrong end</h2>
      <p>
        The pitch CEOs hear is an agent that predicts which customers will
        pay late. It sounds clever, so that&apos;s where the budget goes. I
        see the same result each time: a score nobody acts on, sitting next
        to an inbox of 200 unmatched payments that a credit controller still
        clears by hand on a Friday.
      </p>
      <p>
        Order to cash leaks money in boring places. An invoice goes out with
        the wrong PO number and the customer&apos;s AP team parks it for 30
        days. A payment lands with no reference and sits in suspense for 2
        weeks. A reminder that should go on day 3 goes on day 25 because the
        person who sends them was on holiday. None of that needs prediction.
        It needs matching, checking and chasing done on time, every day,
        which is the work agents do well.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portrait-newyork.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          New York, US. He builds the cash application agent before anything
          that predicts.
        </figcaption>
      </figure>

      <h2>The 5 steps I use inside client companies</h2>

      <h3>1. Split the chain and pick 2 links</h3>
      <p>
        Order to cash is 7 or 8 separate jobs that happen to share a
        customer. I list them, then I put each one in a column: the agent
        does it, the agent drafts and a person approves, or a person does it.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Job</th>
            <th style={th}>Who does it</th>
            <th style={th}>Named owner</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Cash application (match payments to invoices)</td>
            <td style={td}>Agent, exceptions to a person</td>
            <td style={td}>Credit controller</td>
          </tr>
          <tr>
            <td style={td}>Invoice check before it goes out</td>
            <td style={td}>Agent checks, billing sends</td>
            <td style={td}>Billing lead</td>
          </tr>
          <tr>
            <td style={td}>Reminders on day 3, 10 and 21 past due</td>
            <td style={td}>Agent, after a 30 day review period</td>
            <td style={td}>Credit controller</td>
          </tr>
          <tr>
            <td style={td}>New customer credit check</td>
            <td style={td}>Agent drafts, person approves</td>
            <td style={td}>Financial controller</td>
          </tr>
          <tr>
            <td style={td}>Disputes and deductions</td>
            <td style={td}>Agent sorts and routes, person decides</td>
            <td style={td}>Account owner</td>
          </tr>
          <tr>
            <td style={tdLast}>Credit limits, write-offs, credit notes</td>
            <td style={tdLast}>Person only</td>
            <td style={tdLast}>CFO</td>
          </tr>
        </tbody>
      </table>
      <p>
        I start with cash application and the invoice check. They touch the
        ledger, not the customer, so a mistake costs an hour of someone&apos;s
        time, not a relationship.
      </p>

      <h3>2. Fix the customer master before you build</h3>
      <p>
        An agent can&apos;t match a payment to a customer who exists 3 times
        in the ledger under 3 spellings. Before I write a line of the agent,
        I get one record per customer, a billing contact that works, the
        payment terms and the PO rules for the 20 customers who make up most
        of the revenue. That usually takes 2 to 3 weeks and it&apos;s the
        part everyone wants to skip. I wrote about the same groundwork in{" "}
        <Link href="/blog/how-do-i-map-a-business-process-for-an-ai-agent-2026-10-28">
          how to map a process for an AI agent
        </Link>
        .
      </p>

      <h3>3. Set a match rate before the agent posts anything</h3>
      <p>
        For the first 30 days the cash application agent proposes matches
        and a person posts them. I track how many it gets right. When it
        clears 90% of payments with no correction for 2 weeks running, it
        posts on its own and sends only the leftovers to the controller. In
        most companies I work with, that leaves 5 to 15 payments a day for a
        person instead of 100 or more.
      </p>

      <h3>4. Write the chasing rules down, then let it chase</h3>
      <p>
        Collections reminders go out in a real person&apos;s name, with the
        invoice attached, on fixed days. The agent stops the moment a
        customer replies with anything other than a date, and it never
        mentions late fees, legal action or account holds. Those are a
        person&apos;s call. For the first 30 days every reminder is drafted
        and approved. After that, only the top 20 accounts by revenue stay
        on approval.
      </p>

      <h3>5. Give the owner 4 numbers every week</h3>
      <p>
        Days sales outstanding, the share of payments matched with no touch,
        the value of disputes older than 14 days, and cash collected against
        the forecast. The CFO sees them every Monday. If the dispute number
        climbs 2 weeks in a row, someone looks at what the agent is routing
        and why. The collected figure feeds the{" "}
        <Link href="/blog/ai-cash-flow-forecasting">
          live cash runway
        </Link>{" "}
        and, at month end, the{" "}
        <Link href="/blog/ai-month-end-close">bank match</Link> is already
        done.
      </p>

      <h2>From my operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs. I spent twenty years in the C-suite, had three exits, including
        Cake to American Express and Tripbod to TripAdvisor. As a CFO, cash was the number I
        checked before anything else each morning. Now I build and run agent
        systems inside companies for finance, sales pipeline, onboarding and
        compliance evidence, and I coach CFOs one to one on running them.
      </p>
      <p>
        Inside one client I run, the cash application agent reads the bank
        feed overnight, matches what it can, and posts a live cash figure
        before 6am. The credit controller starts the day with a short list
        of payments it couldn&apos;t place, each with its best guess and the
        reason it wasn&apos;t sure. The reminders go out at 9am from her
        name. She still owns every dispute and every call to a customer who
        is 60 days late. She doesn&apos;t spend Friday matching
        remittances any more.
      </p>

      <h2>Will AI collections agents upset my customers?</h2>
      <p>{FAQ_CUSTOMERS}</p>

      <h2>Do I need a new ERP to run order to cash with AI agents?</h2>
      <p>{FAQ_ERP}</p>

      <h2>How much can AI agents reduce DSO?</h2>
      <p>{FAQ_DSO}</p>

      <h2>Where I come in</h2>
      <p>
        This is the work I build and run inside companies. In the first 2
        weeks I split your order to cash into its jobs, name an owner for
        each and clean the customer master with your team. Then I build the
        cash application and invoice check agents and run them with your
        controller until the match rate holds. How I work is on the{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator</Link>{" "}
        page, and the wider finance side is mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>. How many unmatched
        payments are sitting in your suspense account today? Start at{" "}
        <Link href="/">meethayat.com</Link> and tell me.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
