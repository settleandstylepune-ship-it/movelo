import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://movelo-pi.vercel.app";
const TITLE = "Settle & Style — You move in. We make it home.";
const DESCRIPTION =
  "Settle & Style bundles cleaning, packers & movers, furniture assembly, electrical, plumbing and full home setup into one coordinated move-in experience in Pune.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: "%s" },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: "Settle & Style",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Settle & Style",
  description: DESCRIPTION,
  url: BASE_URL,
  areaServed: {
    "@type": "City",
    name: "Pune",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <header className="border-b border-black/5 bg-cream/80 backdrop-blur sticky top-0 z-40">
          <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg tracking-tight">
              Settle &amp; <span className="text-terracotta">Style</span>
            </Link>
            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
              <Link href="/services" className="hover:text-terracotta">Services</Link>
              <Link href="/packages" className="hover:text-terracotta">Packages</Link>
              <Link href="/#how-it-works" className="hover:text-terracotta">How it works</Link>
              <Link href="/about" className="hover:text-terracotta">About</Link>
              <Link href="/partner" className="hover:text-terracotta">Become a partner</Link>
            </nav>
            <Link
              href="/book"
              className="rounded-full bg-terracotta text-white text-sm font-semibold px-4 py-2 hover:bg-terracotta-dark transition"
            >
              Book your home setup
            </Link>
          </div>
        </header>
        {children}
        <footer className="border-t border-black/5 mt-24">
          <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-charcoal/60 grid sm:grid-cols-4 gap-8">
            <div className="sm:col-span-1">
              <div className="font-semibold text-charcoal mb-1">Settle &amp; Style</div>
              Pune, Maharashtra · you move in, we make it home.
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/services" className="hover:text-terracotta">Services</Link>
              <Link href="/packages" className="hover:text-terracotta">Packages</Link>
              <Link href="/service-areas" className="hover:text-terracotta">Service areas</Link>
              <Link href="/partner" className="hover:text-terracotta">Become a partner</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="hover:text-terracotta">About us</Link>
              <Link href="/faqs" className="hover:text-terracotta">FAQs</Link>
              <Link href="/testimonials" className="hover:text-terracotta">Customer stories</Link>
              <Link href="/contact" className="hover:text-terracotta">Contact</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="hover:text-terracotta">Privacy</Link>
              <Link href="/terms" className="hover:text-terracotta">Terms</Link>
              <Link href="/refunds" className="hover:text-terracotta">Cancellation &amp; Refunds</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
