export const metadata = { title: "Cancellation & Refunds Policy — Settle & Style" };

export default function RefundsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 prose prose-sm prose-headings:font-semibold">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Cancellation &amp; Refunds Policy</h1>
      <p className="text-charcoal/50 text-sm mb-10">Last updated: December 2026</p>

      <h2>1. Before a quotation is accepted</h2>
      <p>
        Submitting an enquiry does not obligate you to proceed, and there is no charge or cancellation fee at
        this stage. You may withdraw an enquiry at any time before accepting a quotation, at no cost.
      </p>

      <h2>2. After a booking is confirmed</h2>
      <ul>
        <li>
          <strong>More than 48 hours before the scheduled service:</strong> You may reschedule or cancel free of
          charge.
        </li>
        <li>
          <strong>Within 48 hours of the scheduled service:</strong> A partial cancellation charge may apply to
          cover vendor-partner scheduling commitments, communicated to you at the time of cancellation.
        </li>
        <li>
          <strong>No-show or access not provided on the scheduled day:</strong> The visit will be treated as
          completed for scheduling purposes, and rescheduling may incur an additional visit charge.
        </li>
      </ul>

      <h2>3. Refunds for advance payments</h2>
      <p>
        If you have made an advance payment and cancel within the free-cancellation window above, the full
        advance will be refunded to your original payment method within 7–10 business days. If cancellation
        falls within the chargeable window, the applicable cancellation charge will be deducted and the balance
        refunded within the same timeframe.
      </p>

      <h2>4. Service quality issues</h2>
      <p>
        If completed work does not match the agreed scope or quality, contact us within 48 hours of service
        completion. We will coordinate a remedy with the vendor partner — this may include a re-visit, partial
        refund, or full refund depending on the issue, assessed case by case.
      </p>

      <h2>5. How to cancel or request a refund</h2>
      <p>
        Contact us via the details on our <a href="/contact">Contact page</a>, quoting your booking reference
        number, and our team will process your request.
      </p>
    </main>
  );
}
