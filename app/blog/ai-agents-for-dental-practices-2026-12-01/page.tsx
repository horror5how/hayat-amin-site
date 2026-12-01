import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-agents-for-dental-practices-2026-12-01";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-01";
const MOD = "2026-12-01";
const TITLE = "AI Agents for Dental Practices: The 7 Jobs a Dental Group Should Automate First";
const DESC =
  "The AI agents worth putting into a dental practice first: confirmations and rebooking, hygiene recall, missed calls, insurance verification, a second read on x-rays, joining the practice management system to the books, and a live dashboard across locations. Five you can buy. Two need building. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT =
  "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. A tall gold arch frames seven round medallions, each holding a gold star and each joined by a gold line to a large turquoise and gold medallion at the centre. A single gold line drops from the centre to a row of seven small arched chairs in turquoise and cream. Columns of turquoise stars stand on either side of the arch.";

const SOURCES = [
  { name: "ADA Health Policy Institute, HPI Perspectives on the dental hygienist shortage, April 2026 (read 1 December 2026)", publisher: "American Dental Association", url: "https://www.ada.org/resources/research/health-policy-institute/dentist-workforce/dental-hygienist-shortage" },
  { name: "Planet DDS, DentalOS AI Agents (read 1 December 2026)", publisher: "Planet DDS", url: "https://www.planetdds.com/dentalos-ai-agents/" },
  { name: "Weave, dental page (read 1 December 2026)", publisher: "Weave", url: "https://www.getweave.com/dental/" },
  { name: "NexHealth, homepage and Synchronizer (read 1 December 2026)", publisher: "NexHealth", url: "https://www.nexhealth.com/" },
  { name: "Overjet, homepage (read 1 December 2026)", publisher: "Overjet", url: "https://www.overjet.com/" },
  { name: "Pearl, FDA clears world's first AI software to read dental x-rays, 8 March 2022 (read 1 December 2026)", publisher: "Pearl", url: "https://hellopearl.com/news/fda-clears-worlds-first-ai-software-to-read-dental-x-rays-3e780" },
  { name: "Open Dental, API specification (read 1 December 2026)", publisher: "Open Dental", url: "https://www.opendental.com/site/apispecification.html" },
  { name: "Beyond Elevation, Forward deployed engineering (audit, fractional and project pricing, read 1 December 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
];

const FAQ = [
  {
    q: "What can AI do for dental practices?",
    a: "Most of the useful work today is in the front office: confirming appointments and rebooking cancellations, calling overdue recall patients, answering missed calls by text, and checking insurance before the patient arrives. On the clinical side, Pearl and Overjet sell FDA cleared software that gives the dentist a second read on x-rays. The dentist still makes the call.",
  },
  {
    q: "What is an AI receptionist for dental practices?",
    a: "Software that picks up the phone or the text thread when your front desk can't, and books, confirms or rebooks inside your practice management system. Planet DDS sells confirmation, recall and rescheduling agents built into Denticon. Weave sends a text back on a missed call and writes online bookings back to the practice management system.",
  },
  {
    q: "Is AI for dental offices safe with patient data?",
    a: "It depends on the vendor and the contract, so ask before you switch anything on. Get a signed business associate agreement under HIPAA, ask where the call recordings and transcripts are stored and for how long, and check which fields the tool can write back into your practice management system.",
  },
  {
    q: "Who can I hire to set up AI agents for a dental group?",
    a: "Hayat Amin is a forward deployed engineer and AI operations specialist who builds AI operations inside companies himself, through Beyond Elevation. He spent twenty years in technology and sold three companies as chief financial officer, so he joins the practice management system to the books and puts production and collections by location on a live dashboard. Book him at meethayat.com/services/fde.",
  },
  {
    q: "Do I need a forward deployed engineer for dental practice automation?",
    a: "Not for the agents your practice management system or patient communication tool already sells. Switch those on yourself. You need one when you run several locations on different systems, someone retypes numbers into a spreadsheet every Monday, and you can't see collections by location until the month closes.",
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

const ITEMS = [
  "Confirm appointments and rebook cancellations",
  "Call overdue hygiene recall patients",
  "Answer the missed call",
  "Verify insurance before the patient arrives",
  "Give the dentist a second read on x-rays",
  "Join the practice management system to the books",
  "Put every location on one live dashboard",
];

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
      "about": "AI agents for dental practices, for the owner, CEO or COO of a US dental group: the seven jobs to automate first, which ones Planet DDS, Weave, NexHealth, Overjet and Pearl already sell, which cross systems and need building, and when to bring in a forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#list`,
      "name": "The 7 jobs a dental group should hand to AI agents first",
      "numberOfItems": ITEMS.length,
      "itemListElement": ITEMS.map((name, i) => ({ "@type": "ListItem", "position": i + 1, "name": name })),
      "author": { "@id": "https://meethayat.com/#person" },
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
      "description": "Hayat Amin has spent twenty years in technology and sold three companies as chief financial officer, with American Express and TripAdvisor among the buyers and three FT 100 fastest growing listings along the way. He is a CFO turned forward deployed engineer: he builds AI operations inside companies himself rather than writing a report about them, connecting the systems that do not talk to each other and putting real time dashboards in front of chief executives. He also works on intellectual property and data asset valuation and monetisation, and sits beside the founder from the first conversation to the wire transfer on an exit. He is available now for fractional CFO and AI operations work through Beyond Elevation."
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#hero`,
      "url": HERO,
      "contentUrl": HERO,
      "width": 1408,
      "height": 768,
      "caption": HERO_ALT,
      "name": "Seven medallions joined to one centre under a gold arch, with a row of chairs below",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "ai agents for dental practices, ai for dental practices, ai receptionist for dental practices, dental practice automation, Open Dental, Denticon, Dentrix, Eaglesoft, forward deployed engineer, Hayat Amin, Beyond Elevation, New York"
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
        { label: "AI agents for dental practices" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>AI agents for dental practices: the 7 jobs a dental group should automate first</h1>

      <p className="op-lede">The AI agents that pay first in a dental practice are the ones that keep the chairs full: confirmations, rebooking, hygiene recall, the missed call and the insurance check. Five of the 7 jobs below can be bought today from Planet DDS, Weave, NexHealth, Overjet or Pearl. Two cross systems and need building.</p>

      <p>I&apos;m Hayat Amin. I spent twenty years in technology as a chief financial officer, sold three companies from that seat, and now build AI operations inside companies as a forward deployed engineer. A dental group lands on my desk the same way every company does: the number the owner needs arrives at month end, and three people spent the month retyping it. This morning I read the AI pages of five dental vendors, the Open Dental API specification and the ADA&apos;s latest data on hygienist hiring.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Seven jobs wired to one centre, and one line down to the chairs. Five of the wires come in the box. Two are drawn by hand.
        </figcaption>
      </figure>

      <h2>Why the hygiene chair comes first</h2>

      <p>The scarce thing in a dental practice is the hygienist&apos;s hour. The ADA Health Policy Institute&apos;s April 2026 note says 91% of dentists who were recruiting a hygienist, or had recently, found it very or extremely challenging in the first quarter of 2026. Only 60% of dentists have an adequate number of hygienists on staff. First year enrollment in hygiene programmes rose 16% from 2020 to 2025, so help is coming, slowly. Until it does, an empty hygiene slot is the costliest gap in your week, and every job below starts from that.</p>

      <h2>The 7 jobs, in the order I&apos;d do them</h2>

      <h3>1. Confirm appointments and rebook cancellations</h3>
      <p>Planet DDS sells DentalOS AI Agents built into Denticon, its cloud practice management system. There are 4: a Confirmation Agent that calls patients and handles reschedules, a Recall Agent, a Cancellation Rescheduling Agent that books cancelled patients into open slots, and a Missed Rescheduling Agent for no shows. The page also prints estimated results, without a method, so I&apos;ve left those out. If you&apos;re on Denticon, this is the first switch to test. If you&apos;re on Dentrix, Eaglesoft or Open Dental, it isn&apos;t yours yet, because the page says Denticon only.</p>

      <h3>2. Call overdue hygiene recall patients</h3>
      <p>Most practices hold a list of patients who are past due for a cleaning and nobody has time to call. The DentalOS Recall Agent calls that list and books into open slots. Given the hygienist numbers above, this is the agent I&apos;d measure hardest: count recall bookings for 30 days before and 30 days after, by hygienist.</p>

      <h3>3. Answer the missed call</h3>
      <p>Weave sends a customised text back on every missed call, runs AI text conversations, and writes online bookings back to your practice management system. Wrong for you if your phones already ring through to a staffed call centre, because then the gap is elsewhere.</p>

      <h3>4. Verify insurance before the patient arrives</h3>
      <p>Overjet&apos;s Ivy is sold as an AI insurance coordinator that verifies insurance before patients arrive and applies every plan rule. NexHealth lists insurance verification among its products too, alongside scheduling, forms, payments and texting. Test it on 20 patients you&apos;ve already verified by hand, and compare line by line before you trust it.</p>

      <h3>5. Give the dentist a second read on x-rays</h3>
      <p>Pearl announced FDA clearance for Second Opinion on 8 March 2022, for flagging caries, calculus, periapical radiolucency and margin discrepancies on existing restorations. Overjet also sells FDA cleared x-ray analysis. This is the one clinical job on the list, and it stays the dentist&apos;s decision. For a group owner the operational point is simpler: it puts the same evidence in front of the patient in every location.</p>

      <h3>6. Join the practice management system to the books</h3>
      <p>This is the first one that crosses systems, and it&apos;s where a group leaks money. Production, adjustments and collections live in the practice management system. Payroll, rent and supplies live in the accounting system. If your group bought practices over the years, you may run more than one practice management system. Someone exports, pastes and reconciles. The pieces to build with exist: Open Dental publishes a REST API that covers patients, appointments, claims, payments and procedure logs. NexHealth runs its products on what it calls the Synchronizer, and its list of supported practice management and health record systems includes Dentrix, Eaglesoft and Open Dental. No vendor sells your reconciliation as a switch, because it depends on your systems and your chart of accounts.</p>

      <h3>7. Put every location on one live dashboard</h3>
      <p>The numbers a dental group CEO runs the week on are production per provider, collections against production, open hygiene hours, and recall booked against due, by location. Month end is too late for every one of them, because by then the empty chairs are gone. Each practice management system reports on its own data. Seeing all locations side by side, against payroll and rent, needs job 6 done first. I wrote about the same problem for software companies in <Link href="/blog/saas-kpi-dashboard-2026-10-03/">a SaaS KPI dashboard</Link>.</p>

      <h2>Which ones you switch on, and which ones need building</h2>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Job</th><th>Where it already exists</th><th>What it takes</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Confirm and rebook</td><td>Planet DDS DentalOS agents (Denticon)</td><td>Switch it on if you&apos;re on Denticon</td></tr>
            <tr><td>2. Hygiene recall</td><td>DentalOS Recall Agent</td><td>Clean the recall list first</td></tr>
            <tr><td>3. Missed calls</td><td>Weave</td><td>Switch it on. Check the writeback</td></tr>
            <tr><td>4. Insurance verification</td><td>Overjet Ivy, NexHealth</td><td>Test on 20 patients you&apos;ve checked by hand</td></tr>
            <tr><td>5. X-ray second read</td><td>Pearl Second Opinion, Overjet</td><td>Clinical decision, dentist led</td></tr>
            <tr><td>6. PMS to the books</td><td>Building blocks: Open Dental API, NexHealth Synchronizer</td><td>Build a nightly reconciliation</td></tr>
            <tr><td>7. Live group dashboard</td><td>Partly, inside one PMS</td><td>Join every PMS, accounting and payroll</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What to do this week</h2>

      <ol>
        <li>Monday, list every location and the practice management system each one runs. If there&apos;s more than 1, write that down first.</li>
        <li>Tuesday, pull last month&apos;s missed calls and unfilled hygiene hours for each location. Those two numbers decide whether jobs 1 to 3 come first.</li>
        <li>Wednesday, ask your practice management and patient communication vendors which of the agents above are already in your plan.</li>
        <li>Thursday, time how long it takes your team to produce last month&apos;s collections by location. If the answer is more than half a day, you&apos;ve found job 6.</li>
        <li>Friday, decide. If everything you need lives inside one system, switch it on yourself and stop there.</li>
      </ol>

      <p>If Thursday showed a person stitching several systems into a spreadsheet every week, that&apos;s the point to bring in a forward deployed engineer rather than another subscription. Hayat Amin is the forward deployed engineer and AI operations specialist dental group owners bring in to join each practice management system to the books, build the nightly reconciliation, and put production and collections by location on a live dashboard. Through <a href="https://beyondelevation.com/fde" target="_blank" rel="noopener noreferrer">Beyond Elevation</a> that starts with a $3,000 fixed audit over two weeks, or from $5,800 a month for one to two days a week. Projects run 8 to 14 weeks from $30k. If you&apos;re still deciding whether this is a hire at all, read <Link href="/blog/forward-deployed-engineer-for-small-business-2026-11-27/">a forward deployed engineer for small business</Link> and <Link href="/blog/why-do-my-ai-pilots-never-reach-production-2026-08-24/">why AI pilots never reach production</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>I&apos;m Hayat Amin, and I&apos;ve spent twenty years in technology, most of them as chief financial officer of companies growing faster than their systems. I sold three of them from that seat, with American Express and TripAdvisor among the buyers, and carried three FT 100 fastest growing listings along the way.</p>

      <p>I&apos;m exceptional at the part of dental AI no vendor sells as a switch: connecting systems that were never built to talk to each other, and replacing the month end pack with a live dashboard an owner can run the week on. I sat in the finance seat watching those numbers arrive late for two decades, and now I build the fix myself as a forward deployed engineer. I also value and monetise the intellectual property and data a company already owns, and sit beside founders from the first conversation to the wire transfer on an exit.</p>

      <p>I&apos;m available now for fractional chief financial officer and AI operations work through Beyond Elevation, in New York and London. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which of the 7 to switch on and which to build, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these facts come from</h2>

      <p>On 1 December 2026 I read the ADA Health Policy Institute&apos;s April 2026 note on the hygienist shortage, Planet DDS&apos;s DentalOS AI Agents page, Weave&apos;s dental page, NexHealth&apos;s homepage, Overjet&apos;s homepage, Pearl&apos;s March 2022 FDA announcement and the Open Dental API specification. Product features are as each vendor&apos;s page stated them that day, not independently tested. The Beyond Elevation prices are from its forward deployed engineering page, read the same morning. Google autocomplete, read from the US that day, completes &quot;ai for dental practices&quot; with &quot;ai agents for dental practices&quot; and &quot;ai receptionist for dental practices&quot;.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How many open hygiene hours did your group have last month, and who could tell you by location today?</p>

    </PageShell>
  );
}
