import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "which-procurement-work-should-i-hand-to-ai-agents-first-2026-12-01";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-01";
const MOD = "2026-12-01";
const TITLE = "Which Procurement Work Should I Hand to AI Agents First?";
const DESC =
  "Hand AI agents the invoice to purchase order match first, then purchase request intake, supplier onboarding paperwork, contract renewal watch and monthly spend review. Keep supplier choice, negotiation, bank detail changes and payment release with a named person, by Hayat Amin.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-standing-professional.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, fractional CFO, AI operator, and IP & patent strategist (London, United Kingdom). Hayat Amin builds and runs AI systems for which procurement work should i hand to ai agents first";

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

const LEAD_ANSWER =
  "Hand AI agents the invoice to purchase order match first, because it's the highest volume, most rule bound work in procurement and a person still approves every payment. After that I add purchase request intake, supplier onboarding paperwork, contract renewal watch and a monthly spend review, one at a time, and I keep supplier choice, negotiation, bank detail changes and payment release with a named person.";

const FAQ_NEGOTIATE =
  "Not on anything that matters. An agent can prepare the brief: what you spent with the supplier over 24 months, what the contract says on price rises, and the 3 nearest alternatives you already buy from. A person holds the conversation. On contracts under £5,000 a year some companies let an agent send a standard renewal request, but I'd keep a person's name on the email and the decision.";

const FAQ_NEVER =
  "Four things. It never adds or changes a supplier's bank details, because that's the door invoice fraud comes through, and every change gets a phone call back to a number already on file. It never releases a payment. It never signs or accepts a contract. It never creates a new supplier without a person approving it. The agent reads, matches, drafts and flags. People commit money.";

const FAQ_SOFTWARE =
  "You need purchase orders somewhere, not a big procurement suite. If your accounting system raises POs and records what was received, that's enough for the first agent. Check that yours also records goods received. What you can't skip is the habit: if fewer than 70% of supplier invoices have a PO behind them, fix that over 2 to 3 months first, or the agent has nothing to match against.";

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
        { "@type": "Thing", name: "AI agents for procurement" },
        { "@type": "Thing", name: "AI in procurement process" },
        { "@type": "Thing", name: "AI agents for business operations", url: `${SITE}/services/ai-agent-operator/` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Which procurement work should I hand to AI agents first?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Can AI agents negotiate with suppliers?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_NEGOTIATE },
        },
        {
          "@type": "Question",
          name: "What should a procurement AI agent never be allowed to do?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_NEVER },
        },
        {
          "@type": "Question",
          name: "Do I need procurement software before using AI agents?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_SOFTWARE },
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
      keywords: "Hayat Amin, AI agents for procurement, AI operator, AI agents for business operations, AI-native CFO, AI coach for CFOs, London",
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
        { label: "Which Procurement Work Should I Hand to AI Agents First?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI operations · Updated {MOD}</span>
      <h1>Which Procurement Work Should I Hand to AI Agents First?</h1>
      <p className="op-lede">
        Hand AI agents the invoice to purchase order match first, because
        it&apos;s the highest volume, most rule bound work in procurement and
        a person still approves every payment. After that I add purchase
        request intake, supplier onboarding paperwork, contract renewal watch
        and a monthly spend review, one at a time, and I keep supplier choice,
        negotiation, bank detail changes and payment release with a named
        person.
      </p>

      <h2>Why companies start in the wrong place</h2>
      <p>
        Most CEOs I talk to want the agent to negotiate. It&apos;s the demo
        every vendor shows: an agent that emails 12 suppliers and comes back
        with a 9% saving. In a 100 person company, though, negotiation is a
        few conversations a quarter. The hours sit somewhere duller.
      </p>
      <p>
        A company that size might process 1,200 to 1,800 supplier invoices a
        month. If a third of them need someone to chase the purchase order,
        check what was delivered and fix a coding error, that&apos;s 60 to 90
        hours a month of a skilled person&apos;s time. Picture a team that
        spends 6 months on a negotiation pilot while that queue grows behind
        it. The agent that pays back first is the boring one.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-standing-professional.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin in London. He builds and runs the AI agents behind a
          company&apos;s finance and operations, and coaches CFOs one to one
          on the same work.
        </figcaption>
      </figure>

      <h2>The order I hand procurement to agents</h2>

      <h3>1. Invoice to purchase order match</h3>
      <p>
        The agent reads each supplier invoice as it lands, finds the purchase
        order and the goods received note, and checks quantity, price and
        tax. When all three agree inside a tolerance I set with the
        controller (usually 2% or £50, whichever is lower), it codes the
        invoice and queues it for approval. When they don&apos;t, it writes
        one line saying why and sends it to the person who raised the order.
      </p>
      <p>
        In month one I expect 10 to 15% of invoices in the exception queue.
        By month 4, on clean data, it&apos;s 3 to 5%. That&apos;s the number
        I report to the CEO each month, next to hours saved.
      </p>

      <h3>2. Purchase request intake</h3>
      <p>
        Most requests arrive as a Slack message or an email that says
        &quot;can we buy this&quot;. The agent turns each one into a proper
        request: supplier, amount, cost centre, budget left this quarter, and
        which policy rule applies. Then it routes it to the right approver.
        Requests under £1,000 inside budget go to the budget holder only.
        Anything over £25,000 also goes to the CFO. I give this 3 to 4 weeks
        to settle once the invoice match is stable.
      </p>

      <h3>3. Supplier onboarding paperwork</h3>
      <p>
        New suppliers mean forms: company number, VAT or tax registration,
        insurance certificates, signed terms, a data protection
        questionnaire. The agent collects them, checks each one against
        public registers where it can, chases what&apos;s missing at day 3
        and day 7, and hands a complete file to a person who approves the
        supplier. It never enters bank details. Those come from the supplier
        on headed paper and a person confirms them by phone.
      </p>

      <h3>4. Contract and renewal watch</h3>
      <p>
        Few 100 person companies keep every contract&apos;s notice period
        in one place. The agent reads the
        contract folder once, builds a register of value, term, auto renewal
        and notice period, and flags each renewal 90 days out to the budget
        holder. I plan for the first pass to turn up 2 to 5 subscriptions
        nobody uses any more, and cancelling them often covers the build in
        one quarter.
      </p>

      <h3>5. Monthly spend review</h3>
      <p>
        Once the first 4 are running, the agent has clean data to read. Each
        month it groups spend by supplier and category, finds duplicate
        suppliers (the same firm set up twice under 2 names), flags prices
        that rose more than the contract allows, and lists the 20 suppliers
        that make up 80% of spend. The CFO gets a one page note. A person
        decides what to do with it.
      </p>

      <h2>What each agent gives back, and what a person keeps</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Agent</th>
            <th style={th}>Hours a month back (100 people)</th>
            <th style={th}>Weeks to go live</th>
            <th style={th}>Person keeps</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Invoice to PO match</td>
            <td style={td}>50 to 80</td>
            <td style={td}>4 to 6</td>
            <td style={td}>Payment approval</td>
          </tr>
          <tr>
            <td style={td}>Purchase request intake</td>
            <td style={td}>15 to 25</td>
            <td style={td}>3 to 4</td>
            <td style={td}>The yes or no</td>
          </tr>
          <tr>
            <td style={td}>Supplier onboarding</td>
            <td style={td}>10 to 20</td>
            <td style={td}>3 to 4</td>
            <td style={td}>Bank details, supplier approval</td>
          </tr>
          <tr>
            <td style={td}>Contract renewal watch</td>
            <td style={td}>5 to 10</td>
            <td style={td}>2 to 3</td>
            <td style={td}>Renew or cancel</td>
          </tr>
          <tr>
            <td style={tdLast}>Monthly spend review</td>
            <td style={tdLast}>5 to 10</td>
            <td style={tdLast}>2 to 3</td>
            <td style={tdLast}>What to renegotiate</td>
          </tr>
        </tbody>
      </table>
      <p>
        All 5 together take 4 to 6 months to put in, one agent stable for 30
        days before the next goes live. The full order for finance sits on
        the <Link href="/ai-for-cfos">AI for CFOs</Link> page, and the wider
        set up is in{" "}
        <Link href="/blog/how-do-i-run-my-back-office-on-ai-agents-2026-09-01">
          how to run a back office on AI agents
        </Link>
        .
      </p>

      <h2>From my operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite, with three exits and
        three FT100 listings. Now I build and run AI agent systems inside
        companies, across finance, sales pipeline, onboarding and compliance
        evidence, and I coach CFOs one to one.
      </p>
      <p>
        In a company sale, the buyer&apos;s diligence team asks for every
        supplier contract with its notice period, and most finance teams
        build that list by hand. I&apos;d rather the register already
        exists. Inside one client today, an agent reconciles every bank
        account before 6am and posts one live cash runway figure, so the
        controller starts on the exceptions it left, not on the matching.
        Procurement follows the same pattern: the person owns the rules and
        the exceptions, and the agent does the reading.
      </p>

      <h2>Can AI agents negotiate with suppliers?</h2>
      <p>{FAQ_NEGOTIATE}</p>

      <h2>What should a procurement AI agent never be allowed to do?</h2>
      <p>{FAQ_NEVER}</p>

      <h2>Do I need procurement software before using AI agents?</h2>
      <p>{FAQ_SOFTWARE}</p>

      <h2>Where I come in</h2>
      <p>
        This is the work I do inside companies. In the first 2 weeks I count
        your invoices, purchase orders and exceptions, then I put the invoice
        match live by week 6 with your controller as its owner and add the
        rest one at a time. How I work is on the{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator</Link>{" "}
        page. How many supplier invoices does your team touch by hand each
        month? Start at <Link href="/">meethayat.com</Link> and tell me.
      </p>
    </PageShell>
  );
}
