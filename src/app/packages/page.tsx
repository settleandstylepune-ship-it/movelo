import Link from "next/link";

export const metadata = { title: "Home setup packages — Settle & Style" };

const PACKAGES = [
  {
    name: "Essential Move-In",
    tagline: "The basics, handled",
    includes: ["Move-in deep cleaning", "Packers & movers for a 1–2 BHK", "Basic furniture assembly"],
    fit: "Best for renters moving into a flat that's already liveable.",
  },
  {
    name: "Complete Home Setup",
    tagline: "Most popular",
    includes: [
      "Everything in Essential Move-In",
      "Kitchen & wardrobe organization",
      "Electrical, plumbing & AC install",
      "Curtains & TV installation",
    ],
    fit: "Best for most new-home move-ins — covers the full setup checklist.",
    highlight: true,
  },
  {
    name: "Premium Home Setup",
    tagline: "Fully done for you",
    includes: [
      "Everything in Complete Home Setup",
      "Interior decoration & styling support",
      "Furniture & appliance sourcing",
      "Dedicated move coordinator on-site",
    ],
    fit: "Best for buyers of a new home who want zero hands-on involvement.",
  },
];

export default function PackagesPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <div className="max-w-2xl mb-12">
        <h1 className="text-3xl font-semibold tracking-tight mb-3">Home setup packages</h1>
        <p className="text-charcoal/60">
          Three starting points — every package is scoped and priced to your specific home
          (1 BHK to a large villa) in your itemized quotation. Nothing here is a fixed published
          price; request a quote to see exact numbers for your move.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PACKAGES.map((p) => (
          <div
            key={p.name}
            className={`rounded-2xl p-6 flex flex-col ${
              p.highlight ? "border-2 border-terracotta bg-white" : "border border-black/5 bg-white"
            }`}
          >
            <p className="text-xs font-semibold text-terracotta uppercase tracking-wide mb-1">
              {p.tagline}
            </p>
            <h2 className="text-lg font-semibold mb-4">{p.name}</h2>
            <ul className="space-y-2 text-sm text-charcoal/70 mb-5 flex-1">
              {p.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-charcoal/50 mb-4">{p.fit}</p>
            <Link
              href="/book"
              className="text-center rounded-full bg-terracotta text-white font-semibold px-5 py-2.5 text-sm hover:bg-terracotta-dark transition"
            >
              Get a quote
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
