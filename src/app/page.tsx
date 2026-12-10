import Link from "next/link";

const services = [
  "House cleaning & deep cleaning",
  "Packers & movers",
  "Furniture assembly & shifting",
  "Kitchen & wardrobe setup",
  "Electrical, plumbing & AC install",
  "TV, curtains & home organization",
];

const steps = [
  { title: "Tell us your move", body: "Share your city, BHK, move-in date and what you need — 2 minutes." },
  { title: "Get one quote", body: "One transparent, itemized quote. No chasing five different vendors." },
  { title: "We coordinate everyone", body: "One move coordinator manages every vendor, start to finish." },
  { title: "Move in, settled", body: "You walk into a home that's ready — not a pile of boxes." },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-20">
        <div className="max-w-2xl">
          <p className="text-terracotta font-semibold text-sm tracking-wide uppercase mb-4">
            Now live in Pune
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
            You move in. <br /> We handle everything else.
          </h1>
          <p className="mt-5 text-lg text-charcoal/70 max-w-xl">
            Cleaning, packers &amp; movers, furniture, electrical, plumbing, kitchen setup —
            one coordinator, one quote, zero vendor-chasing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition"
            >
              Book your home setup
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-charcoal/15 font-semibold px-6 py-3 hover:border-charcoal/40 transition"
            >
              See all services
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5">
        <h2 className="text-2xl font-semibold mb-8">Everything your new home needs</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s} className="rounded-2xl border border-black/5 bg-white p-5 text-sm font-medium">
              {s}
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5 scroll-mt-20">
        <h2 className="text-2xl font-semibold mb-10">How it works</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.title}>
              <div className="h-9 w-9 rounded-full bg-charcoal text-cream flex items-center justify-center text-sm font-semibold mb-3">
                {i + 1}
              </div>
              <h3 className="font-semibold mb-1">{step.title}</h3>
              <p className="text-sm text-charcoal/60">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5">
        <h2 className="text-2xl font-semibold mb-6">Why Settle & Style</h2>
        <div className="grid sm:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="font-semibold mb-1">One coordinator, not five vendors</h3>
            <p className="text-charcoal/60">You deal with one person. We manage every service provider.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Upfront, itemized pricing</h3>
            <p className="text-charcoal/60">Published starting prices. No surprise charges after the job starts.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Verified vendor network</h3>
            <p className="text-charcoal/60">Every partner is verified before they're assigned to your home.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
