import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Patrick Everman — Quality Engineering Senior Manager based in NYC, open to Director of QE, Head of QE, Senior QE Manager, Staff QE Engineer, and consulting engagements.",
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Get in Touch
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Actively exploring new roles and consulting engagements. I typically
          respond within 24 hours. Based in New York City — open to local,
          remote, hybrid, and relocation (Japan, France, Seattle, Vancouver BC,
          Montréal).
        </p>
      </header>

      {/* Direct contact info */}
      <section className="mb-12" aria-label="Contact information">
        <address className="not-italic space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide w-20 shrink-0 pt-0.5">
              Email
            </span>
            <a
              href="mailto:everman.patrick@gmail.com"
              className="text-accent hover:underline font-medium break-all"
            >
              everman.patrick@gmail.com
            </a>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide w-20 shrink-0 pt-0.5">
              LinkedIn
            </span>
            <a
              href="https://www.linkedin.com/in/patrick-everman/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium break-all"
            >
              linkedin.com/in/patrick-everman
            </a>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide w-20 shrink-0 pt-0.5">
              GitHub
            </span>
            <a
              href="https://github.com/patwhatev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-medium break-all"
            >
              github.com/patwhatev
            </a>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide w-20 shrink-0 pt-0.5">
              Location
            </span>
            <span className="text-gray-700">
              New York, NY · Open to remote &amp; relocation
            </span>
          </div>
        </address>
      </section>

      {/* Open to */}
      <section className="mb-12 p-6 bg-gray-50 rounded-xl border border-gray-100" aria-label="Roles I'm open to">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
          Currently Open To
        </h2>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex gap-2"><span className="text-accent">→</span> Director of Quality Engineering</li>
          <li className="flex gap-2"><span className="text-accent">→</span> Head of Quality Engineering</li>
          <li className="flex gap-2"><span className="text-accent">→</span> Quality Engineering Senior Manager</li>
          <li className="flex gap-2"><span className="text-accent">→</span> Staff Quality Engineer (IC)</li>
          <li className="flex gap-2"><span className="text-accent">→</span> QE Consulting &amp; Advisory</li>
        </ul>
      </section>

      {/* Contact form */}
      <section aria-label="Contact form">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
          Send a Message
        </h2>
        <form
          action="https://formspree.io/f/mvzngooz"
          method="POST"
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition resize-none"
              placeholder="Tell me about the role or project — or just say hello."
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-dark transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
