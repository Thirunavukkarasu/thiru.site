"use client";

import { useState } from "react";

type Stage = {
  name: string;
  what: string;
  pieces: string[];
  hard: string;
};

const stages: Stage[] = [
  {
    name: "Application",
    what: "A family chooses to pay for a course in EMIs and fills in one loan application, whichever lender ends up funding it.",
    pieces: ["Customer onboarding", "Loan application", "Eligibility checks"],
    hard: "One journey for the customer, even though every lender had its own eligibility rules.",
  },
  {
    name: "KYC",
    what: "We verify who the customer is before any lender sees the application.",
    pieces: ["KYC", "Video KYC", "Credit bureau check (CIBIL)"],
    hard: "Compliance and security: identity data has to be handled the way regulators expect.",
  },
  {
    name: "Approval",
    what: "The application goes to a lender, who checks credit and approves or rejects it.",
    pieces: ["Loan origination (LOS)", "Lender selection", "Approval"],
    hard: "Every lender had different APIs, documents and approval steps, and all of them had to look the same to our customers.",
  },
  {
    name: "Disbursal",
    what: "The lender pays BYJU'S, and the customer's course subscription is switched on.",
    pieces: ["Disbursal", "Subscription activation", "Order updates"],
    hard: "The loan, the order and the subscription had to stay in sync, including when one of them was cancelled.",
  },
  {
    name: "Collections",
    what: "Every month, the EMI is collected from the customer's bank account until the loan is closed.",
    pieces: [
      "eNACH mandates through Digio",
      "Auto-debit scheduling",
      "EMI tracking",
      "Bounce handling with IVR calls",
      "Loan cancellation",
    ],
    hard: "The hardest problem we cracked. See below.",
  },
];

export default function LoanJourney() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div className="not-prose my-8">
      <div
        role="tablist"
        aria-label="Stages of a loan"
        className="flex flex-wrap gap-2"
      >
        {stages.map((s, i) => (
          <button
            key={s.name}
            role="tab"
            id={`stage-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`stage-panel-${i}`}
            onClick={() => setActive(i)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              i === active
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-gray-300 text-gray-700 hover:border-gray-500 dark:border-gray-700 dark:text-gray-300"
            }`}
          >
            <span className="mr-1 text-xs opacity-60">{i + 1}</span>
            {s.name}
          </button>
        ))}
      </div>

      {/* Progress line: how far along the loan this stage is. */}
      <div className="mt-4 h-1 rounded bg-gray-200 dark:bg-gray-800">
        <div
          className="h-1 rounded bg-black transition-all duration-300 motion-reduce:transition-none dark:bg-white"
          style={{ width: `${((active + 1) / stages.length) * 100}%` }}
        />
      </div>

      {stages.map((s, i) => (
        <div
          key={s.name}
          role="tabpanel"
          id={`stage-panel-${i}`}
          aria-labelledby={`stage-tab-${i}`}
          hidden={i !== active}
          className="mt-4 rounded-lg border border-gray-200 p-4 dark:border-gray-800"
        >
          <p className="mb-3">{s.what}</p>
          <ul className="mb-3 flex flex-wrap gap-2">
            {s.pieces.map((p) => (
              <li
                key={p}
                className="rounded bg-gray-100 px-2 py-0.5 text-sm dark:bg-gray-900"
              >
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            <strong>Hard part:</strong> {s.hard}
          </p>
        </div>
      ))}

      <p className="sr-only" aria-live="polite">
        Showing stage {active + 1} of {stages.length}: {stage.name}
      </p>
    </div>
  );
}
