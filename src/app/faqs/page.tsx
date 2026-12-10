export const metadata = { title: "FAQs — Settle & Style" };

const FAQS = [
  {
    q: "Do I have to book a full package, or can I book just one service?",
    a: "Either. On the booking form you can choose Individual services, Custom home setup, or Complete move-in package — we never force you into a bundle.",
  },
  {
    q: "How does pricing work?",
    a: "After you submit an enquiry, our coordinator reviews your requirements and sends an itemized quotation before any work begins — covering each service, any discounts, and a coordination fee. Nothing is charged until you accept the quote.",
  },
  {
    q: "Who actually does the work — Settle & Style, or someone else?",
    a: "Settle & Style coordinates a network of verified, independent vendor partners (cleaners, movers, electricians, carpenters, and more). We manage quoting, scheduling and quality on your behalf, so you deal with one point of contact instead of several.",
  },
  {
    q: "How are vendor partners verified?",
    a: "Every partner goes through a verification step before being assigned to a customer's home. We also track ratings and feedback after each job to keep standards consistent.",
  },
  {
    q: "What areas of Pune do you cover?",
    a: "We're currently focused on Baner, Wakad, Hinjewadi, Kharadi, Viman Nagar, Hadapsar, Kothrud, Bavdhan, Pimple Saudagar, Narhe and Dhayri — see our Service Areas page. If you're elsewhere in Pune, submit an enquiry anyway; we're expanding coverage.",
  },
  {
    q: "Can I cancel or reschedule after booking?",
    a: "Yes — see our Cancellation & Refunds policy for the exact windows and any applicable charges close to the service date.",
  },
  {
    q: "How do I become a vendor partner?",
    a: "Visit our Become a partner page and submit your details. Our partnerships team verifies applicants and reaches out within 2 business days.",
  },
];

export default function FaqsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-10">Frequently asked questions</h1>
      <div className="space-y-6">
        {FAQS.map((f) => (
          <div key={f.q} className="rounded-2xl border border-black/5 bg-white p-6">
            <h2 className="font-semibold mb-2">{f.q}</h2>
            <p className="text-sm text-charcoal/70">{f.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
