import PartnerForm from "./PartnerForm";

export const metadata = { title: "Become a partner — Settle & Style" };

const benefits = [
  { title: "Steady job flow", body: "We bring you customers — no marketing spend, no lead-gen hassle." },
  { title: "Fair, transparent commission", body: "Know exactly what you earn on every job before you accept it." },
  { title: "We handle the customer", body: "Quoting, scheduling and payment collection happen on our side." },
];

export default function PartnerPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14">
      <div className="max-w-2xl mb-12">
        <h1 className="text-3xl font-semibold tracking-tight mb-3">Become a Settle & Style partner</h1>
        <p className="text-charcoal/60">
          We're building a verified network of cleaning, moving, installation and home-setup
          professionals across Pune. Join as a vendor partner and get steady, qualified jobs sent
          your way.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-14 text-sm">
        {benefits.map((b) => (
          <div key={b.title}>
            <h3 className="font-semibold mb-1">{b.title}</h3>
            <p className="text-charcoal/60">{b.body}</p>
          </div>
        ))}
      </div>

      <div className="max-w-xl">
        <h2 className="text-xl font-semibold mb-6">Apply now</h2>
        <PartnerForm />
      </div>
    </main>
  );
}
