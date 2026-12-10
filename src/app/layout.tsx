import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Movelo — You move in. We handle the rest.",
  description:
    "Movelo bundles cleaning, packers & movers, furniture assembly, electrical, plumbing and full home setup into one coordinated move-in experience in Pune.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal antialiased">
        <header className="border-b border-black/5 bg-cream/80 backdrop-blur sticky top-0 z-40">
          <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg tracking-tight">
              move<span className="text-terracotta">lo</span>
            </Link>
            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
              <Link href="/services" className="hover:text-terracotta">Services</Link>
              <Link href="/packages" className="hover:text-terracotta">Packages</Link>
              <Link href="/how-it-works" className="hover:text-terracotta">How it works</Link>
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
          <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-charcoal/60 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <div className="font-semibold text-charcoal mb-1">movelo</div>
              Pune, Maharashtra · you move in, we handle the rest.
            </div>
            <div className="flex gap-6">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/refunds">Cancellation &amp; Refunds</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
