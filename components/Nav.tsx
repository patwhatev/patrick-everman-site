"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <nav
        className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="font-semibold text-stone-900 hover:text-accent transition-colors"
        >
          Patrick Everman
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-500">
          <li>
            <Link href="/about" className="hover:text-stone-900 transition-colors">
              About
            </Link>
          </li>
          <li>
            <Link href="/writing" className="hover:text-stone-900 transition-colors">
              Writing
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-stone-900 transition-colors">
              Contact
            </Link>
          </li>
          <li>
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Patrick_Everman_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-stone-500 hover:text-stone-900 transition-colors"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4 text-sm font-medium"
        >
          <Link href="/about" onClick={() => setOpen(false)} className="text-stone-600 hover:text-stone-900">
            About
          </Link>
          <Link href="/writing" onClick={() => setOpen(false)} className="text-stone-600 hover:text-stone-900">
            Writing
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="text-stone-600 hover:text-stone-900">
            Contact
          </Link>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Patrick_Everman_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent"
          >
            Resume ↗
          </a>
        </div>
      )}
    </header>
  );
}
