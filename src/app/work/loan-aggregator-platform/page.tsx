import Link from "next/link";
import type { Metadata } from "next";
import LoanJourney from "./loan-journey";
import Architecture from "./architecture";

export const metadata: Metadata = {
  title: "BYJU'S Loan Aggregator Platform",
  description:
    "The thing I'm proudest of building: a loan platform at BYJU'S that took families from loan application to the last EMI, across multiple lenders. First version in under 3–4 months.",
};

const facts = [
  ["Role", "Architect, developer and engineering lead"],
  ["When", "2020–21, BYJU'S Business Technology"],
  ["First version", "Under 3–4 months"],
  ["Lenders", "Avanse, IIFL, HDFC, Kotak and ICICI"],
  ["Stack", "React, Node.js, PostgreSQL, Kafka, Docker, AWS"],
];

export default function LoanAggregatorPlatform() {
  return (
    <article className="prose">
      <p>
        <Link href="/work">← Work</Link>
      </p>

      <h1>BYJU&apos;S Loan Aggregator Platform</h1>

      <p>
        This is the thing I&apos;m proudest of building. At BYJU&apos;S we built
        a platform that let families pay for courses in monthly instalments
        through several lenders, from the first application to the last EMI.
      </p>

      <dl className="not-prose my-6 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-gray-500">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2>Why we built it</h2>
      <p>
        BYJU&apos;S courses were expensive to pay for all at once, so many
        families paid in EMIs, with a lender paying BYJU&apos;S upfront. There
        was no single system for this. A lot of the work was manual, we had
        only a few lending partners, and approvals were slow.
      </p>
      <p>
        Then Capital Float stopped disbursing loans. Mrinal Mohit, our COO at
        the time, asked us to bring new lenders live quickly. We launched the
        first version with Avanse and IIFL in under three to four months, and
        added more lenders after that.
      </p>

      <h2>What made it hard</h2>
      <ul>
        <li>
          <strong>Every lender was different:</strong> different APIs,
          documents, eligibility rules and approval steps.
        </li>
        <li>
          <strong>Money and regulation:</strong> KYC, video KYC and NACH
          mandates all come with compliance rules.
        </li>
        <li>
          <strong>Many systems had to agree:</strong> a cancelled order, a
          failed subscription or a cancelled loan had to reach every system
          that cared about it.
        </li>
        <li>
          <strong>The team and the time:</strong> we built it during COVID,
          with a young team, and none of us had built a fintech product
          before.
        </li>
      </ul>

      <h2>The loan journey</h2>
      <p>Pick a stage to see what happens there and what was hard about it.</p>
      <LoanJourney />

      <h2>How it was built</h2>
      <p>
        Each part of the loan has its own service. The services talk through
        Kafka events, so a change such as a cancellation reaches every service
        that needs to know. PostgreSQL holds customers, loans and
        transactions, and lenders and other partners connect through
        integrations at the edge.
      </p>
      <Architecture />

      <h2>The hardest problem: collecting EMIs</h2>
      <p>
        Getting a loan approved is only the start. The money comes back one
        EMI at a time, every month, and that was the hardest part to get
        right.
      </p>
      <p>
        Each customer signs an eNACH mandate through our Digio integration, so
        the EMI can be debited from their bank account automatically. On top
        of that we had to schedule the debits, follow NPCI&apos;s rules, and
        handle bounced EMIs with automated IVR calls. When a loan or an order
        was cancelled, collections had to stop at the right moment too.
      </p>

      <h2>What I&apos;m proud of</h2>
      <p>
        We built a complex fintech product from scratch, in a difficult year,
        with a young team. The real success wasn&apos;t just the product. It
        was the team we built and the culture we created along the way.
      </p>

      <p>
        <Link href="/work">← More work</Link>
      </p>
    </article>
  );
}
