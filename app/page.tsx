import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Patrick Everman — Quality Engineering Leader",
  description:
    "Patrick Everman is a Quality Engineering Senior Manager in NYC with 10 years in engineering. Specializes in test automation, incident management, SDLC optimization, and building QE organizations from the ground up.",
  openGraph: {
    title: "Patrick Everman — Quality Engineering Leader",
    description:
      "10 years in engineering. 7 years scaling QE teams. Deep expertise in test automation, incident management, and defect reduction.",
    url: "https://yoursite.com", // TODO: replace with real domain
  },
};

const skills = [
  "Python",
  "TypeScript",
  "Playwright",
  "Cypress",
  "pytest",
  "Jest",
  "Kubernetes",
  "AWS · GCP",
  "TDD / BDD",
  "Incident Management",
  "SDLC Optimization",
  "Team Scaling",
];

const highlights = [
  {
    stat: "1 → 18",
    label: "Engineers hired and developed",
    context:
      "Built Wunderkind's QE department from scratch across onshore and offshore teams.",
  },
  {
    stat: "150 → 5,000+",
    label: "Tests across all layers",
    context:
      "Grew a single e2e suite into full coverage: unit, API, integration, e2e, and load.",
  },
  {
    stat: ">80%",
    label: "Vendor cost reduction",
    context:
      "$95k → $19k while improving E2E execution speed 35% and cutting flake-rate 40%.",
  },
];

export default function SplashPage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-center max-w-5xl mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-accent font-medium text-sm tracking-widest uppercase mb-4">
              NYC · Open to remote &amp; relocation
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-5">
              Patrick Everman
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-gray-400 mb-6">
              Quality Engineering Senior Manager
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
              I build quality engineering organizations that eliminate defect
              escape — combining 10 years of hands-on test automation expertise
              with 7 years scaling QE teams, leading incident management
              programs, and optimizing SDLC processes at growth-stage companies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/about"
                className="px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors"
              >
                About Me
              </Link>
              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Patrick_Everman_Resume_Jun.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-medium hover:border-gray-400 hover:text-gray-900 transition-colors"
              >
                Download Resume ↗
              </a>
              <Link
                href="/contact"
                className="px-6 py-3 text-gray-500 font-medium hover:text-gray-900 transition-colors"
              >
                Get in Touch →
              </Link>
            </div>
          </div>

          {/* Headshot */}
          <div className="shrink-0">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pat.png`}
              alt="Patrick Everman, Quality Engineering Senior Manager"
              width={320}
              height={420}
              priority
              className="rounded-2xl object-cover shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Skills strip */}
      <section
        className="border-y border-gray-100 bg-gray-50/60 py-8"
        aria-label="Technical skills and competencies"
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Core Stack
          </p>
          <ul className="flex flex-wrap gap-2" role="list">
            {skills.map((skill) => (
              <li
                key={skill}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-600 font-medium"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Impact numbers */}
      <section
        className="max-w-5xl mx-auto px-6 py-20"
        aria-label="Career highlights"
      >
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
          By the Numbers
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.stat}
              className="border border-gray-100 rounded-xl p-6 hover:border-gray-300 hover:shadow-sm transition-all"
            >
              <p className="text-4xl font-bold text-gray-900 mb-1 tracking-tight">
                {item.stat}
              </p>
              <p className="text-sm font-semibold text-accent mb-3">
                {item.label}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.context}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/about"
            className="text-accent font-medium hover:underline text-sm"
          >
            Full experience →
          </Link>
        </div>
      </section>

      {/* What I do */}
      <section className="border-y border-gray-100 bg-gray-50/60 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Where I Add Value
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Test Automation Architecture",
                body: "Designing scalable, maintainable test frameworks — from first principles to 5,000+ test suites across unit, API, integration, e2e, and load.",
              },
              {
                title: "Incident Management",
                body: "Building and running on-call programs, DRBC scenarios, and compliance postures (GDPR, ISO, SOC II) that hold up under scrutiny.",
              },
              {
                title: "QE Team Building",
                body: "Recruiting, developing, and structuring quality engineering organizations — onshore and offshore — that scale with product complexity.",
              },
              {
                title: "SDLC Optimization",
                body: "Reducing false positives, triage time, and defect escape rate through better tooling, process, and a culture of shared ownership over quality.",
              },
            ].map(({ title, body }) => (
              <div key={title}>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                  {title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">Let&apos;s work together.</h2>
            <p className="text-gray-400">
              Open to Director / Head of QE, Senior QE Manager, Staff QE
              Engineer, and consulting engagements.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-6 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
