"use client";

import { useEffect, useRef } from "react";

type Layer = { name: string; items: string[] };

const layers: Layer[] = [
  { name: "People", items: ["Learners and families", "Operations: support and collections"] },
  { name: "Channels", items: ["Web app", "Mobile web", "IVR calls"] },
  { name: "Edge", items: ["API gateway"] },
  {
    name: "Services",
    items: [
      "Loan origination (LOS)",
      "Loan management (LMS)",
      "Collections and EMI bounces",
      "Subscriptions",
      "Payments",
      "Customer and consent",
    ],
  },
  {
    name: "Events and data",
    items: [
      "Kafka: loan status, collections, cancellations",
      "PostgreSQL: customers, loans, transactions",
    ],
  },
  {
    name: "Partners",
    items: [
      "Lenders (NBFCs and banks)",
      "Digio: eNACH mandates",
      "Credit bureau",
      "KYC and video KYC",
      "Salesforce CRM",
      "IVR provider",
    ],
  },
  { name: "Runs on", items: ["Docker", "AWS"] },
];

// Layers fade in one after another the first time the diagram scrolls into
// view. Without JavaScript, or with reduced motion, everything is shown at once.
export default function Architecture() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen or scrolled past: show it now instead of hiding it.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true";
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="reveal not-prose my-8 flex flex-col gap-2"
      role="figure"
      aria-label="Architecture of the loan aggregator platform, from people at the top to infrastructure at the bottom"
    >
      {layers.map((layer, i) => (
        <div key={layer.name} className="reveal-item" style={{ transitionDelay: `${i * 120}ms` }}>
          <div
            className="flex flex-col gap-2 rounded-lg border border-gray-200 p-3 sm:flex-row sm:items-start dark:border-gray-800"
          >
            <div className="w-32 shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {layer.name}
            </div>
            <ul className="flex flex-wrap gap-2">
              {layer.items.map((item) => (
                <li
                  key={item}
                  className="rounded bg-gray-100 px-2 py-0.5 text-sm dark:bg-gray-900"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {i < layers.length - 1 && (
            <div aria-hidden className="text-center text-xs text-gray-400">
              ↓
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
