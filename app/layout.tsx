import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Patrick Everman",
    default: "Patrick Everman — Quality Engineering Leader",
  },
  description:
    "Patrick Everman is a Quality Engineering Senior Manager based in NYC with 10 years in engineering and 7 years scaling QE teams. Specializes in test automation architecture, incident management, SDLC optimization, and defect reduction.",
  metadataBase: new URL("https://yoursite.com"), // TODO: replace with real domain
  openGraph: {
    type: "profile",
    siteName: "Patrick Everman",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Patrick Everman",
  jobTitle: "Quality Engineering Senior Manager",
  url: "https://yoursite.com", // TODO: replace with real domain
  email: "everman.patrick@gmail.com",
  telephone: "413-376-8701",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.linkedin.com/in/patrick-everman/",
    "https://github.com/patwhatev",
  ],
  knowsAbout: [
    "Quality Engineering",
    "Test Automation",
    "Incident Management",
    "SDLC Optimization",
    "Defect Reduction",
    "Engineering Management",
    "Python",
    "TypeScript",
    "Playwright",
    "Cypress",
    "Kubernetes",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-stone-900 min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>
        <Nav />
        <main id="main" className="pt-16 flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
