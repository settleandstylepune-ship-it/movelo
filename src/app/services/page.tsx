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

export const metadata = { title: "All services — Settle & Style" };

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">All services</h1>
      <p className="text-charcoal/60 mb-10">
        Book individually, or let us put together a custom or complete home setup package for you.
      </p>

      <section id="packages" className="mb-14 scroll-mt-20">
        <h2 className="text-xl font-semibold mb-6">Three ways to book</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-black/5 bg-white p-6">
            <h3 className="font-semibold mb-2">Individual services</h3>
            <p className="text-sm text-charcoal/60">
              Just need one thing done — deep cleaning, an AC install, furniture assembly? Book it on its own, no bundle required.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-terracotta bg-white p-6">
            <h3 className="font-semibold mb-2">Custom home setup</h3>
            <p className="text-sm text-charcoal/60">
              Pick the mix of services your move needs. We quote them together and coordinate every vendor as one job.
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-6">
            <h3 className="font-semibold mb-2">Complete move-in package</h3>
            <p className="text-sm text-charcoal/60">
              Everything — cleaning, move, assembly, installs, setup — handled end to end so you walk into a finished home.
            </p>
          </div>
        </div>
      </section>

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
