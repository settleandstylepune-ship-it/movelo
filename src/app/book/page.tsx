import BookingForm from "./BookingForm";

export const metadata = { title: "Book your home setup — Settle & Style" };

export default function BookPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Book your home setup</h1>
      <p className="text-charcoal/60 mb-10">
        Tell us about your move — takes about 2 minutes. No payment required to submit an enquiry.
      </p>
      <BookingForm />
    </main>
  );
}
