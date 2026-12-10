import Link from "next/link";

const categories = [
  {
    name: "Cleaning",
    items: ["House cleaning", "Deep cleaning", "Bathroom & kitchen cleaning"],
  },
  {
    name: "Moving",
    items: ["Packers & movers", "Packing & unpacking", "Furniture shifting & assembly"],
  },
  {
    name: "Setup & organization",
    items: ["Kitchen setup", "Wardrobe organization", "Home organization", "Interior setup & decoration"],
  },
  {
    name: "Installation",
    items: ["Electrical work", "Plumbing", "AC installation", "Geyser installation", "TV installation", "Curtains & blinds"],
  },
  {
    name: "Essentials",
    items: ["Furniture & appliance sourcing", "Grocery & household essentials"],
  },
];

export const metadata = { title: "All services — Movelo" };

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">All services</h1>
      <p className="text-charcoal/60 mb-10">
        Book individually, or let us put together a custom or complete home setup package for you.
      </p>
      <div className="grid sm:grid-cols-2 gap-8">
        {categories.map((cat) => (
          <div key={cat.name} className="rounded-2xl border border-black/5 bg-white p-6">
            <h2 className="font-semibold mb-3">{cat.name}</h2>
            <ul className="space-y-2 text-sm text-charcoal/70">
              {cat.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link
          href="/book"
          className="inline-block rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition"
        >
          Request a custom quote
        </Link>
      </div>
    </main>
  );
}
