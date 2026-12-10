export const metadata = { title: "Contact — Settle & Style" };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Contact us</h1>
      <p className="text-charcoal/60 mb-10">
        Based in Pune, Maharashtra. Reach out with any question about a booking, quotation, or partnership.
      </p>

      <div className="grid sm:grid-cols-2 gap-5">
        <a
          href="https://wa.me/910000000000"
          className="rounded-2xl border border-black/5 bg-white p-6 hover:border-terracotta transition"
        >
          <div className="font-semibold mb-1">WhatsApp</div>
          <div className="text-sm text-charcoal/60">Chat with our team directly</div>
        </a>
        <a
          href="tel:+910000000000"
          className="rounded-2xl border border-black/5 bg-white p-6 hover:border-terracotta transition"
        >
          <div className="font-semibold mb-1">Call us</div>
          <div className="text-sm text-charcoal/60">Speak to a move coordinator</div>
        </a>
      </div>

      <div className="mt-10 rounded-2xl border border-black/5 bg-white p-6">
        <div className="font-semibold mb-1">Have a specific booking question?</div>
        <p className="text-sm text-charcoal/60 mb-4">
          Fill out our enquiry form and mention your reference number if you already have one.
        </p>
        <a
          href="/book"
          className="inline-block rounded-full bg-terracotta text-white font-semibold px-5 py-2.5 text-sm hover:bg-terracotta-dark transition"
        >
          Go to enquiry form
        </a>
      </div>
    </main>
  );
}
