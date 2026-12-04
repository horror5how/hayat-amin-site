import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-finance-agents-controls";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-04";
const MOD = "2026-12-04";
const TITLE = "Controls for Finance Agents: What a Human Signs Off";
const DESC =
  "A human signs off anything a finance agent does that moves money, changes the ledger, leaves the company or changes the agent's own rules. The agent works alone on reading, matching and drafting, with a 10% weekly sample and money thresholds, not confidence scores. The five tier sign-off matrix, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-office-casual.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, UK). Hayat Amin builds and runs AI systems for controls for finance agents: what a human signs off";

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
  "A human signs off anything a finance agent does that moves money, changes the ledger, leaves the company or changes the agent's own rules: payments, journals, filings, credit notes and the agent's thresholds and instructions. The agent can read, match, reconcile and draft on its own, as long as every run is logged, 10% of its unattended work is checked every week, and the limits that decide what needs a human are set in pounds, not in the model's confidence score.";

const FAQ_SOX =
  "The same way they apply to any system in your close. Under Section 404 of Sarbanes-Oxley, management has to assess its internal control over financial reporting, so the agent goes into the control matrix like an ERP module would. That means access and change control over the agent itself, plus a human review control that leaves evidence: who approved what, when, and what they looked at. An approval with no sign the reviewer read anything won't pass.";

const FAQ_PAYMENTS =
  "In my setups, no. An agent can prepare the payment run, check each invoice against the purchase order and the receipt, and flag anything odd, such as a new supplier or a changed bank account. It never holds the credentials that release money. One person approves the run, and over £25,000 it takes two. A change to supplier bank details is confirmed by phone, by a person, every time.";

const FAQ_SOD =
  "Yes, if you treat the agent as the preparer. The agent proposes the entry, a person approves it, and a third person owns the agent's instructions and thresholds. The one setup that breaks segregation of duties is the controller who writes the agent's rules and also approves everything it posts. In a team of 4 or 5, I give the rules to the CFO and the approvals to the controller.";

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
        { "@type": "Thing", name: "Internal controls for AI agents in finance" },
        { "@type": "Thing", name: "Human in the loop approval in finance" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What should a human sign off when AI agents run finance work?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "How do SOX controls apply to AI agents in finance?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_SOX },
        },
        {
          "@type": "Question",
          name: "Can an AI agent approve payments?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_PAYMENTS },
        },
        {
          "@type": "Question",
          name: "Does segregation of duties still work when an AI agent prepares the entries?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_SOD },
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
      keywords: "Hayat Amin, controls for finance agents, AI agents in finance, human in the loop, AI for CFOs, AI coach for CFOs, London",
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
        { label: "Controls for Finance Agents" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>Controls for Finance Agents: What a Human Signs Off</h1>
      <p className="op-lede">
        A human signs off anything a finance agent does that moves money,
        changes the ledger, leaves the company or changes the agent&apos;s own
        rules: payments, journals, filings, credit notes and the agent&apos;s
        thresholds and instructions. The agent can read, match, reconcile and
        draft on its own, as long as every run is logged, 10% of its
        unattended work is checked every week, and the limits that decide
        what needs a human are set in pounds, not in the model&apos;s
        confidence score.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)}
      </p>

      <h2>Why finance teams get agent controls wrong</h2>
      <p>
        I see two mistakes, and they pull in opposite directions. The first
        team lets the agent post straight to the ledger because the pilot
        looked clean for 3 weeks. The second team makes a person approve
        every single line, so the controller clicks through 400 bank matches
        on a Monday morning.
      </p>
      <p>
        The second one feels safer and it isn&apos;t. Nobody reads 400 lines.
        After the first week the approval is a reflex, and an auditor who
        asks what the reviewer checked gets no answer. You&apos;ve got a
        control on paper and none in practice, plus a controller who has
        lost the 9 hours the agent was meant to save.
      </p>
      <p>
        The fix is to decide, action by action, where the risk sits. Most of
        what a finance agent does is reading and drafting, and that needs a
        sample, not a signature. A small share moves money or changes the
        books, and that share gets a person every time.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-office-casual.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          London, UK. He sets the sign-off rules for the finance agents he
          runs and coaches CFOs to set their own.
        </figcaption>
      </figure>

      <h2>The sign-off matrix I use</h2>
      <p>
        Every action an agent can take goes into one of five tiers. I write
        the matrix in week 1, before the first agent runs, and it fits on one
        page.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Tier</th>
            <th style={th}>What the agent does</th>
            <th style={th}>Human sign-off</th>
            <th style={th}>Who</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>1. Read and draft</td>
            <td style={td}>Reconciliations, variance commentary, chaser drafts, cash runway</td>
            <td style={td}>None per item. 10% sampled weekly</td>
            <td style={td}>Agent owner</td>
          </tr>
          <tr>
            <td style={td}>2. Ledger changes</td>
            <td style={td}>Bank matches, accruals, prepayments, recurring journals</td>
            <td style={td}>Batch approval under £10,000 a line, line by line above</td>
            <td style={td}>Controller</td>
          </tr>
          <tr>
            <td style={td}>3. Money out</td>
            <td style={td}>Payment runs, refunds, credit notes</td>
            <td style={td}>Always. Two people over £25,000</td>
            <td style={td}>CFO plus one</td>
          </tr>
          <tr>
            <td style={td}>4. Leaves the company</td>
            <td style={td}>VAT returns, board pack, lender reports, non-template customer emails</td>
            <td style={td}>Always, by a named person</td>
            <td style={td}>Whoever signs it today</td>
          </tr>
          <tr>
            <td style={tdLast}>5. The agent&apos;s own rules</td>
            <td style={tdLast}>Instructions, thresholds, account mappings, supplier bank details</td>
            <td style={tdLast}>Always, by someone other than the agent owner</td>
            <td style={tdLast}>CFO</td>
          </tr>
        </tbody>
      </table>
      <p>
        The £10,000 and £25,000 lines suit a company of 100 to 200 people.
        For a 30 person company I&apos;d halve them, and for 500 people I&apos;d
        tie them to the materiality figure your auditor already uses.
      </p>

      <h2>The five rules behind the matrix</h2>

      <h3>1. Set limits in money, never in model confidence</h3>
      <p>
        A model that says it&apos;s 97% sure of a match is telling you how
        the text looked, not whether the cash is right. I don&apos;t let a
        confidence score decide what skips a person. The limit is a value in
        pounds, a new counterparty, or an account on a short list (suspense,
        intercompany, director loans), and any of those sends the item to a
        human.
      </p>

      <h3>2. Keep each sign-off batch small enough to read</h3>
      <p>
        No batch goes over 50 items, and exceptions sit at the top with the
        reason the agent flagged them. The reviewer sees the source next to
        each line: the bank line, the invoice, the rule that matched them. If
        a batch takes under 2 minutes to approve every week for a month, I
        look at whether anyone is reading it.
      </p>

      <h3>3. Sample what the agent does alone</h3>
      <p>
        For the first 90 days the agent owner checks 10% of tier 1 work every
        Friday, picked at random by a script, not by the agent. After 90
        clean days it drops to 5%. One repeated mistake moves that agent back
        to 10%, and a mistake that reached the ledger moves the action up a
        tier for 30 days.
      </p>

      <h3>4. Split the duties three ways</h3>
      <p>
        The agent prepares, one person approves, and a different person owns
        the agent&apos;s rules. The agent gets read only access to the bank
        and never holds payment release credentials. Supplier bank detail
        changes are tier 5 because that&apos;s where invoice fraud lands, so
        a person confirms each one by phone on a number already on file.
      </p>

      <h3>5. Log everything and keep a stop switch</h3>
      <p>
        Every run writes what it read, what it proposed, who approved it and
        when, and the log is kept for 12 months. The CFO and the controller
        can each pause any agent in one step, without asking IT. I test that
        switch once a quarter, because a stop nobody has pressed doesn&apos;t
        count. The wider policy those logs sit under is in{" "}
        <Link href="/blog/ai-finance-governance">AI governance for finance</Link>.
      </p>

      <h2>From my operating seat</h2>
      <p>
        I spent twenty years in the C-suite and I&apos;ve had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. I sat
        through enough audits as a CFO to know what an auditor asks for:
        who approved it, and what they looked at. Now I build and run agent
        systems for finance and operations teams, and I coach CFOs one to one
        on doing the same.
      </p>
      <p>
        Inside one client I run, the bank match agent proposes overnight and
        the controller approves a batch of about 30 lines before 9am, with
        the 3 or 4 exceptions at the top. The CFO gets a live cash runway
        figure every morning, which is tier 1 and needs no signature. The
        payment run is still two people and a click, exactly as it was before
        any agent arrived. The controls didn&apos;t get looser. They moved to
        the 5% of actions that carry the risk.
      </p>

      <h2>How do SOX controls apply to AI agents in finance?</h2>
      <p>{FAQ_SOX}</p>

      <h2>Can an AI agent approve payments?</h2>
      <p>{FAQ_PAYMENTS}</p>

      <h2>Does segregation of duties still work when an AI agent prepares the entries?</h2>
      <p>{FAQ_SOD}</p>

      <h2>Where I come in</h2>
      <p>
        I write this matrix with the CFO in the first session, before any
        agent touches the ledger, and then I build and run the agents inside
        it. The order the agents arrive in is in{" "}
        <Link href="/blog/ai-agents-for-finance">AI agents for finance</Link>.
        The full map of the topic is at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the function looks
        like once it&apos;s running is at{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, and the one to
        one sessions are at <Link href="/coach">coaching for CFOs</Link>.
        Which of your finance tasks would you be least comfortable letting
        an agent do alone? Start at <Link href="/">meethayat.com</Link> and
        tell me.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
