import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "15 years of engineering: from TCS to growing BYJU's Business Technology from 4 to 400+ engineers, then leading engineering at Mantys, Kalvium and Eternz.",
};

const roles = [
  {
    company: "Eternz",
    what: "jewellery marketplace",
    role: "Head of Engineering",
    period: "2026",
    note: "Moved the platform from hand-run EC2 boxes to ECS with CI/CD and monitoring, integrated 200+ vendors, and built visual search that lifted conversion by 25%.",
  },
  {
    company: "Kalvium",
    what: "work-integrated upskilling",
    role: "Head of Engineering",
    period: "2024 – 2026",
    note: "Turned split frontend and backend groups into one fullstack team on a Next.js monorepo, and built AI grading used across 15+ universities.",
  },
  {
    company: "Mantys",
    what: "FP&A SaaS",
    role: "VP of Engineering",
    period: "2023 – 2024",
    note: "Led engineering with the CTO seat vacant, rebuilt the remote team, and moved the company onto a modern data stack.",
  },
  {
    company: "EPAM Systems",
    role: "Solutions Architect II",
    period: "2023 – 2024",
  },
  {
    company: "Vymo",
    role: "Principal Architect",
    period: "2022",
  },
  {
    company: "BYJU's",
    what: "EdTech",
    role: "Senior Director of Engineering",
    period: "2018 – 2022",
    note: "Built the Business Technology org from 4 to 400+ engineers, and with it the lending, order and warehouse, finance, sales and learning platforms the operations teams ran on.",
  },
  {
    company: "Comcast",
    role: "Senior Software Engineer III",
    period: "2017",
  },
  {
    company: "TCS",
    role: "Tech Lead",
    period: "2011 – 2017",
  },
];

export default function AboutPage() {
  return (
    <div className="prose">
      <p>
        I started my career at TCS in 2011 and spent six years there, the
        last of them as a tech lead.
      </p>

      <p>
        The biggest chapter so far was BYJU's. I joined a team of 4 and left
        an organisation of 400+ engineers. We couldn't afford many experienced
        hires, so we hired from colleges and taught them; 25+ grew into tech
        leads and engineering managers, and most promotions came from within.
        I worked with each operations VP on the problems their teams hit every
        day and fixed them in software, from sales and supply chain to
        finance and lending.
      </p>

      <p>
        Since then I've led engineering at smaller companies, usually ones
        that were stuck: no CI/CD, slow merges, data nobody trusted. The work
        is mostly the same each time. Fix the fundamentals, simplify the
        architecture, and leave a team that can ship on its own.
      </p>

      <h2>Work</h2>

      <ul className="simple-list">
        {roles.map((r) => (
          <li key={`${r.company}-${r.role}`}>
            <strong>{r.company}</strong>
            {r.what ? ` (${r.what})` : null} · {r.role} · {r.period}
            {r.note ? <p className="mt-1 mb-0">{r.note}</p> : null}
          </li>
        ))}
      </ul>

      <h2>Education</h2>

      <p>B.E. Computer Science, Anna University, Chennai, 2011</p>
    </div>
  );
}
