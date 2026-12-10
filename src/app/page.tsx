import Link from "next/link";

const serviceCards = [
  {
    name: "Cleaning",
    desc: "Full home & move-in deep cleaning",
    img: "https://images.unsplash.com/photo-1492138645880-160f6a5136fa?w=800&q=70&auto=format&fit=crop",
  },
  {
    name: "Moving",
    desc: "Packers, movers & furniture shifting",
    img: "https://images.unsplash.com/photo-1663625318264-695d2d04f11a?w=800&q=70&auto=format&fit=crop",
  },
  {
    name: "Kitchen & setup",
    desc: "Kitchen, wardrobe & home organization",
    img: "https://images.unsplash.com/photo-1769745241584-be9b8227e126?w=800&q=70&auto=format&fit=crop",
  },
  {
    name: "Installation",
    desc: "Furniture assembly, electrical, plumbing",
    img: "https://images.pexels.com/photos/5805489/pexels-photo-5805489.jpeg?w=800&auto=compress",
  },
  {
    name: "Interiors",
    desc: "Kitchen setup & interior decoration",
    img: "https://images.unsplash.com/photo-1633119713175-c53c29479984?w=800&q=70&auto=format&fit=crop",
  },
  {
    name: "Essentials",
    desc: "Furniture, appliances & household supplies",
    img: "https://images.pexels.com/photos/702146/pexels-photo-702146.jpeg?w=800&auto=compress",
  },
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
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="max-w-xl">
            <p className="text-terracotta font-semibold text-sm tracking-wide uppercase mb-4">
              Now live in Pune
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
              You move in. <br /> We make it home.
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
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1663625318264-695d2d04f11a?w=1200&q=75&auto=format&fit=crop"
              alt="A home mid-move, with boxes ready to be unpacked"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Services grid with photography */}
      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5">
        <h2 className="text-2xl font-semibold mb-8">Everything your new home needs</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {serviceCards.map((s) => (
            <div
              key={s.name}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={s.img}
                alt={s.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-cream">
                <h3 className="font-semibold">{s.name}</h3>
                <p className="text-xs text-cream/80">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before / after */}
      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5">
        <h2 className="text-2xl font-semibold mb-2">From move-in chaos to move-in ready</h2>
        <p className="text-charcoal/60 mb-8 max-w-xl">
          Boxes everywhere, no sofa in place, nothing on the walls — a few days later, a home
          you can actually live in.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1663625318264-695d2d04f11a?w=900&q=70&auto=format&fit=crop"
              alt="Before: a room full of unpacked moving boxes"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute top-3 left-3 rounded-full bg-charcoal text-cream text-xs font-semibold px-3 py-1">
              Move-in day
            </span>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1492138645880-160f6a5136fa?w=900&q=70&auto=format&fit=crop"
              alt="After: a clean, settled living room"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute top-3 left-3 rounded-full bg-terracotta text-white text-xs font-semibold px-3 py-1">
              After Settle &amp; Style
            </span>
          </div>
        </div>
      </section>

      {/* How it works */}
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

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-5 py-16 border-t border-black/5">
        <h2 className="text-2xl font-semibold mb-6">Why Settle &amp; Style</h2>
        <div className="grid sm:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="font-semibold mb-1">One coordinator, not five vendors</h3>
            <p className="text-charcoal/60">You deal with one person. We manage every service provider.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Upfront, itemized quotations</h3>
            <p className="text-charcoal/60">A clear quote before any work starts. No surprise charges after the job begins.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Verified vendor network</h3>
            <p className="text-charcoal/60">Every partner is verified before they're assigned to your home.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20 border-t border-black/5">
        <div className="rounded-3xl bg-charcoal text-cream px-8 py-14 sm:px-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-3">Moving into a new home in Pune?</h2>
          <p className="text-cream/70 max-w-lg mx-auto mb-8">
            Tell us what you need — one service or the whole setup — and get a quote within hours.
          </p>
          <Link
            href="/book"
            className="inline-block rounded-full bg-terracotta text-white font-semibold px-7 py-3.5 hover:bg-terracotta-dark transition"
          >
            Book your home setup
          </Link>
        </div>
      </section>
    </main>
  );
}
