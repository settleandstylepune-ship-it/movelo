import Link from "next/link";

export const metadata = {
  title: "Service areas in Pune — Settle & Style",
  description:
    "Settle & Style currently serves Baner, Wakad, Hinjewadi, Kharadi, Viman Nagar, Hadapsar, Kothrud, Bavdhan, Pimple Saugar, Narhe, Dhayri and surrounding Pune localities.",
};

const AREAS = [
  "Baner", "Wakad", "Hinjewadi", "Kharadi", "Viman Nagar", "Hadapsar",
  "Kothrud", "Bavdhan", "Pimple Saudagar", "Narhe", "Dhayri",
];

export default function ServiceAreasPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-3">Where we operate</h1>
      <p className="text-charcoal/60 mb-10">
        We&apos;re currently live across Pune, with our vendor-partner network concentrated in these
        localities. Moving somewhere else in Pune? Submit an enquiry anyway — we cover most of the
        city and expand coverage as demand grows.
      </p>

      <div className="flex flex-wrap gap-2 mb-12">
        {AREAS.map((a) => (
          <span
            key={a}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium"
          >
            {a}
          </span>
        ))}
      </div>

      <div className="rounded-2xl border border-black/5 bg-white p-6 text-center">
        <h2 className="font-semibold mb-2">Not sure if we cover your locality?</h2>
        <p className="text-sm text-charcoal/60 mb-5">
          Tell us where you&apos;re moving — we&apos;ll confirm coverage and connect you with the
          right vendor partners.
        </p>
        <Link
          href="/book"
          className="inline-block rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition"
        >
          Check availability
        </Link>
      </div>
    </main>
  );
}
