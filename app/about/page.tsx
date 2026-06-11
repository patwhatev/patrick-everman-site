import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Patrick Everman — Quality Engineering Senior Manager with 10 years in engineering. Origin story: customer support to self-taught QE to building an 18-person department. Expert in test automation, incident management, and SDLC optimization.",
};

const experience = [
  {
    company: "Wunderkind",
    title: "Quality Engineering Senior Manager",
    start: "2018-05",
    end: "2025-08",
    startDisplay: "May 2018",
    endDisplay: "Aug 2025",
    bullets: [
      "Scaled the QE department from a single engineer to 18 — recruiting, structuring, and developing onshore and offshore teams across multiple product squads.",
      "Expanded the test suite from ~150 e2e tests to >5,000 across unit, API, integration, e2e, and load — architecting self-service tooling that reduced false positives, triage time, and defect escape rate.",
      "Cut department vendor spend by >80% ($95k → $19k) while improving E2E test execution time 35% and reducing flake-rate 40%.",
      "Built and led an incident management program — trained a rotating on-call team of 8 and successfully led audits for GDPR, ISO, and SOC II compliance, as well as DRBC scenarios.",
      "Self-started an AI Steering Committee to establish consistency and quality standards across the organization's growing use of AI tooling.",
      "Led through a COVID-era restructuring — maintained team cohesion and quality output while navigating significant headcount changes, ultimately running a lean two-manager structure through 2025.",
    ],
  },
  {
    company: "Squarespace",
    title: "Quality Engineer",
    start: "2013-12",
    end: "2018-04",
    startDisplay: "Dec 2013",
    endDisplay: "Apr 2018",
    bullets: [
      "Transitioned into QE from customer support after building internal tooling on the side — offered the role by Squarespace's head of QA, contingent on completing a backend development course.",
      "Became the team's authority on testing platforms, bridging communication gaps between product engineering and QE to tighten feedback loops, reduce false-positive rates, and accelerate test cycles.",
      "Advocated for QE's reclassification from Customer Support into Engineering — after leading the entire QE team through Squarespace's official engineering code challenges, the team was reclassified with matching compensation and equity adjustments.",
    ],
  },
];

const skillGroups = [
  {
    label: "Test Automation",
    items: ["Playwright", "Cypress", "pytest", "Jest", "WebdriverIO", "Detox", "Appium"],
  },
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Infrastructure & DevOps",
    items: ["Kubernetes", "GCP", "AWS", "Helm", "CircleCI", "Bamboo", "GitLab / GitHub"],
  },
  {
    label: "Databases & Search",
    items: ["MongoDB", "MySQL", "ElasticSearch"],
  },
  {
    label: "Frontend",
    items: ["React", "Angular"],
  },
  {
    label: "Leadership & Process",
    items: [
      "Incident Management",
      "SDLC Optimization",
      "Release Management",
      "TDD / BDD",
      "Agile / SCRUM",
      "Compliance (GDPR, ISO, SOC II)",
      "Vendor management",
      "Onshore & offshore hiring",
      "Cross-functional mentorship",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Patrick Everman",
    jobTitle: "Quality Engineering Senior Manager",
    description:
      "Quality Engineering Senior Manager with 10 years in engineering and 7 years scaling QE teams. Expert in test automation architecture, incident management, SDLC optimization, and defect reduction.",
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Eastern Washington University",
      },
    ],
    knowsAbout: [
      "Quality Engineering",
      "Test Automation",
      "Incident Management",
      "SDLC Optimization",
      "Defect Reduction",
      "Python",
      "TypeScript",
      "Playwright",
      "Cypress",
      "Kubernetes",
      "Engineering Management",
    ],
  },
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Profile header — bio left, artistic photo right */}
      <header className="flex flex-col sm:flex-row gap-10 items-start mb-14">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Patrick Everman
          </h1>
          <p className="text-base text-gray-400 mb-1">
            Quality Engineering Senior Manager
          </p>
          <p className="text-sm text-gray-400 mb-5">
            New York, NY · Open to remote &amp; relocation
          </p>
          <p className="text-gray-600 leading-relaxed mb-3">
            My path into engineering started in customer support at Squarespace,
            where I quietly built internal tooling on the side — solving problems
            that engineers were too backlogged to reach. That work caught the
            attention of leadership, and Squarespace&apos;s head of QA offered me a
            QE role contingent on completing a backend development course. I
            finished it and became the team&apos;s authority on testing platforms,
            tightening feedback loops between product and QE and driving
            false-positive rates down significantly.
          </p>
          <p className="text-gray-600 leading-relaxed mb-3">
            When QE was still classified under Customer Support, I advocated for
            a formal move into Engineering. After our entire team passed
            Squarespace&apos;s official engineering code challenges, we were
            reclassified — compensation and equity included. That win shaped how
            I lead: fight for your people, stay technically hands-on so you can
            unblock anything, and build environments where critical thinking and
            genuine connection are part of the daily rhythm.
          </p>
          <p className="text-gray-600 leading-relaxed">
            I&apos;m energized by democratic, thoughtful teams that invest in each
            other&apos;s growth as much as the product — where open critique and real
            celebration happen in the same standup.
          </p>
        </div>

        {/* Artistic photo */}
        <div className="shrink-0 sm:w-48 lg:w-56 self-stretch">
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pat-2.png`}
            alt="Patrick Everman"
            width={224}
            height={320}
            className="rounded-2xl object-cover w-full h-full max-h-96 sm:max-h-none"
          />
        </div>
      </header>

      {/* What I bring */}
      <section
        className="grid sm:grid-cols-2 gap-4 mb-16"
        aria-label="Technical and leadership strengths"
      >
        <div className="border border-blue-100 bg-blue-50/40 rounded-xl p-6">
          <h2 className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Technical Depth (IC)
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            I architected test frameworks from first principles at two companies —
            growing suites from zero to thousands of tests across multiple layers.
            I can still get hands-on: diagnose flaky tests, unblock engineers,
            and audit automation coverage directly. My IC background means
            engineers trust my technical judgment, not just my title.
          </p>
        </div>
        <div className="border border-purple-100 bg-purple-50/40 rounded-xl p-6">
          <h2 className="text-xs font-semibold text-purple-600 uppercase tracking-widest mb-3">
            Leadership &amp; Scale (EM)
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">
            Scaled a QE organization from one to 18 — onshore and offshore —
            through multiple growth phases and a pandemic restructuring. I run
            tight, transparent feedback loops and advocate loudly for my team&apos;s
            recognition, compensation, and career development. Quality culture
            isn&apos;t a QE problem; it&apos;s an organizational one, and I build for that.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-16" aria-label="Work experience">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8 pb-3 border-b border-gray-100">
          Experience
        </h2>
        <div className="space-y-12">
          {experience.map((role, i) => (
            <div key={i} className="relative pl-5 border-l-2 border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{role.title}</h3>
                  <p className="text-gray-500 text-sm">{role.company}</p>
                </div>
                <time
                  dateTime={`${role.start}/${role.end}`}
                  className="text-sm text-gray-400 whitespace-nowrap shrink-0"
                >
                  {role.startDisplay} – {role.endDisplay}
                </time>
              </div>
              <ul className="space-y-2.5">
                {role.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="text-sm text-gray-600 leading-relaxed flex gap-2"
                  >
                    <span className="text-gray-300 mt-0.5 shrink-0">–</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-16" aria-label="Skills and technologies">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8 pb-3 border-b border-gray-100">
          Skills
        </h2>
        <div className="space-y-6">
          {skillGroups.map(({ label, items }) => (
            <div key={label}>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2.5">
                {label}
              </p>
              <ul className="flex flex-wrap gap-2" role="list">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-16" aria-label="Education">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6 pb-3 border-b border-gray-100">
          Education
        </h2>
        <div>
          <h3 className="font-semibold text-gray-900">
            B.A. Philosophy, Minor in Japanese
          </h3>
          <p className="text-gray-500 text-sm">Eastern Washington University</p>
          <time dateTime="2013" className="text-sm text-gray-400">
            2009 – 2013
          </time>
        </div>
      </section>

      {/* Resume download */}
      <div>
        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Patrick_Everman_Resume_Jun.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors text-sm"
        >
          Download Resume (PDF) ↗
        </a>
      </div>
    </article>
  );
}
