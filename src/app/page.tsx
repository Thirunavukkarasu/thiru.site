import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SocialLinks from "./social-links";

export const metadata: Metadata = {
  title: "Thirunavukkarasu Muthusamy - Engineering Leader",
  description:
    "Engineering leader in Bengaluru with 15 years of building engineering teams and the systems businesses run on: lending, order and warehouse management, learning platforms and data.",
  keywords: [
    "Engineering Leader",
    "Head of Engineering",
    "Engineering Leadership",
    "System Architecture",
    "Fullstack Developer",
    "Developer Experience",
    "Team Building",
    "Product Development",
    "Technology Leadership",
    "Software Architecture",
    "Engineering Management",
    "Technical Leadership",
    "B2B Products",
    "EdTech",
    "Formzillion",
  ],
  openGraph: {
    title: "Thirunavukkarasu Muthusamy - Engineering Leader",
    description:
      "Engineering leader in Bengaluru with 15 years of building engineering teams and the systems businesses run on: lending, order and warehouse management, learning platforms and data.",
    url: "https://thiru.site",
    siteName: "Thirunavukkarasu Muthusamy",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/3192747?v=4",
        width: 400,
        height: 400,
        alt: "Thirunavukkarasu Muthusamy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thirunavukkarasu Muthusamy - Engineering Leader",
    description:
      "Engineering leader with 15 years of building engineering teams and the systems businesses run on.",
    images: ["https://avatars.githubusercontent.com/u/3192747?v=4"],
    creator: "@thiru_saa",
  },
  alternates: {
    canonical: "https://thiru.site",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Thirunavukkarasu Muthusamy",
    jobTitle: "Engineering Leader",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Anna University",
    },
    description:
      "Engineering leader in Bengaluru with 15 years of building engineering teams and the systems businesses run on: lending, order and warehouse management, learning platforms and data.",
    url: "https://thiru.site",
    image: "https://avatars.githubusercontent.com/u/3192747?v=4",
    sameAs: [
      "https://github.com/Thirunavukkarasu",
      "https://www.linkedin.com/in/thirunavukkarasu-m/",
      "https://x.com/thiru_saa",
    ],
    knowsAbout: [
      "Engineering Leadership",
      "System Architecture",
      "Fullstack Development",
      "Developer Experience",
      "Team Building",
      "Product Development",
      "B2B Products",
      "EdTech",
      "FinTech",
      "E-commerce",
      "Data Engineering",
      "Applied AI",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Engineering Leader",
      description:
        "Building engineering teams and the platforms businesses run on",
    },
  };

  return (
    <div className="prose">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="text-center mb-8">
        <Image
          src="https://avatars.githubusercontent.com/u/3192747?v=4"
          alt="Thirunavukkarasu Muthusamy"
          width={80}
          height={80}
          className="rounded-full mx-auto"
          priority
        />
        <SocialLinks />
      </div>

      <p>
        Hi, I'm Thiru, an engineering leader in Bengaluru. For 15 years
        I've built engineering teams and the systems businesses run on:
        lending, order and warehouse management, learning platforms, and data
        stacks.
      </p>

      <p>
        At BYJU's I grew the Business Technology team from 4 to 400+
        engineers, mostly college hires who learned with us. 25+ of them
        became tech leads and managers. Since then I've helped smaller teams
        at Mantys, Kalvium and Eternz get unstuck: simpler architecture, real
        CI/CD, and fullstack teams that ship every week.
      </p>

      <p>
        I still code, and I write about engineering leadership, team building
        and the occasional rabbit hole.
      </p>

      <p>
        <Link href="/about">Learn more about my background →</Link>
      </p>

      <h2>Some things I've built</h2>

      <ul>
        <li>
          A loan platform at BYJU's that ran the whole loan lifecycle, from
          application to EMI collection, with six lenders
        </li>
        <li>
          Order and warehouse systems at BYJU's, with real-time inventory
          across warehouses
        </li>
        <li>
          AI grading at Kalvium: LLM scoring of written, coding, audio and
          video answers across 15+ universities
        </li>
        <li>Visual search at Eternz that lifted conversion by 25%</li>
        <li>
          A lean modern data stack that took finance reporting from 3 days to
          3 hours
        </li>
        <li>
          <a href="https://formzillion.com/" target="_blank" rel="noopener">
            Formzillion
          </a>
          , an open-source form platform that launched on Product Hunt
        </li>
      </ul>

      <h2>Things I believe</h2>

      <h4>⚙️ developer experience drives user experience</h4>
      <ul>
        <li>
          developer experience is vital for building shipping fast engineering
          teams
        </li>
        <li>
          outdated technology stack is harmful for engineering teams to ship
          fast
        </li>
        <li>
          without fixing developer experience, fixing anything else doesn't
          matter
        </li>
        <li>great developer experience enables great user experience</li>
      </ul>

      <h4>🚀 shipping fast beats the best strategy</h4>
      <ul>
        <li>
          speed is a <em>superpower</em>
        </li>
        <li>create a bias toward shipping</li>
        <li>
          {" "}
          <a
            href="https://www.amazon.com/Team-Topologies-Organizing-Business-Technology/dp/1942788819"
            target="_blank"
            rel="noopener"
          >
            small teams
          </a>{" "}
          ship faster
        </li>
        <li>
          landings &gt; launches (i.e. product adoption &gt; shipping code)
        </li>
        <li>listen, build, ship, tell the customer, then repeat forever</li>
      </ul>

      <h4>⚡ quality over scale</h4>
      <ul>
        <li>building amazing products for fewer users is just as valuable</li>
        <li>user impact drives technical decisions</li>
        <li>
          technical debt is a{" "}
          <a
            href="https://martinfowler.com/articles/is-quality-worth-cost.html"
            target="_blank"
            rel="noopener"
          >
            business decision
          </a>
        </li>
        <li>technical excellence enables business success</li>
      </ul>

      <h4>🎯 simplicity beats complexity</h4>
      <ul>
        <li>don't complicate architecture just to learn new tech</li>
        <li>microservices aren't always the answer</li>
        <li>
          monorepos solve real problems for{" "}
          <a
            href="https://nx.dev/concepts/more-concepts/why-monorepos"
            target="_blank"
            rel="noopener"
          >
            lean teams
          </a>
        </li>
        <li>premature optimization is evil</li>
        <li>don't busy yourself with being busy</li>
      </ul>

      <h4>👥 great teams build great products</h4>
      <ul>
        <li>
          the quality of your team directly impacts the quality of your output
        </li>
        <li>leadership is about enabling others</li>
        <li>
          diversity creates{" "}
          <a
            href="https://www.mckinsey.com/featured-insights/diversity-and-inclusion/diversity-wins-how-inclusion-matters"
            target="_blank"
            rel="noopener"
          >
            better solutions
          </a>
        </li>
        <li>mentorship creates lasting impact</li>
        <li>
          code reviews are about{" "}
          <a
            href="https://google.github.io/eng-practices/review/"
            target="_blank"
            rel="noopener"
          >
            learning
          </a>
          , not gatekeeping
        </li>
      </ul>

      <h4>💬 communication is the job</h4>
      <ul>
        <li>
          clear communication bridges the gap between technical and business
          needs
        </li>
        <li>
          clear writing is{" "}
          <a
            href="https://www.paulgraham.com/writing44.html"
            target="_blank"
            rel="noopener"
          >
            clear thinking
          </a>
        </li>
        <li>leaders step up to provide clarity when absent</li>
        <li>documentation creates clarity</li>
      </ul>

      <h4>📚 continuous learning is non-negotiable</h4>
      <ul>
        <li>technology evolves rapidly, and staying current is essential</li>
        <li>education is the best form of developer marketing</li>
        <li>
          be{" "}
          <a
            href="https://medium.com/@ameet/strong-opinions-weakly-held-a-framework-for-thinking-6530d417e364"
            target="_blank"
            rel="noopener"
          >
            ruthlessly truth-seeking
          </a>
        </li>
      </ul>

      <h4>📝 documentation is code</h4>
      <ul>
        <li>if it's not documented, it doesn't exist</li>
        <li>
          testing is about{" "}
          <a
            href="https://kentcdodds.com/blog/testing-implementation-details"
            target="_blank"
            rel="noopener"
          >
            confidence
          </a>
          , not coverage
        </li>
      </ul>

      <h2>Recent Posts</h2>

      <ul className="simple-list">
        <li>
          <Link href="/writing/how-to-implement-team-collobration-in-sass-application">
            How to Implement Team Collaboration in SaaS Applications
          </Link>
        </li>
        <li>
          <Link href="/writing/how-to-load-env-in-monorepos">
            How to Load Environment Variables in Monorepos
          </Link>
        </li>
      </ul>

      <p>
        <Link href="/writing">View all posts →</Link>
      </p>
    </div>
  );
}
