export const metadata = { title: "Customer stories — Settle & Style" };

export default function TestimonialsPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14 text-center">
      <h1 className="text-3xl font-semibold tracking-tight mb-4">Customer stories</h1>
      <div className="rounded-2xl border border-black/5 bg-white p-10">
        <p className="text-charcoal/70 mb-2">
          We&apos;re just getting started in Pune, so we don&apos;t have customer reviews to share
          yet — and we&apos;d rather leave this page honest than fill it with quotes that
          aren&apos;t real.
        </p>
        <p className="text-sm text-charcoal/50">
          If you book with us, we&apos;ll ask for your feedback afterwards — and with your
          permission, we&apos;d love to feature your story here.
        </p>
      </div>
    </main>
  );
}
