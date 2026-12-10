import { createClient } from "@/lib/supabase/server";

function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

const BOOKING_STATUSES = [
  "BOOKING_CONFIRMED",
  "ADVANCE_RECEIVED",
  "SERVICE_SCHEDULED",
  "IN_PROGRESS",
  "COMPLETED",
  "PAYMENT_PENDING",
  "CLOSED_WON",
];

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: totalLeads },
    { count: newLeads },
    { count: quotationsSent },
    { data: quotationTotals },
    { count: bookingsCount },
    { data: payments },
    { data: expenses },
  ] = await Promise.all([
    supabase.from("leads").select("*", { count: "exact", head: true }),
    supabase.from("leads").select("*", { count: "exact", head: true }).eq("status", "NEW"),
    supabase.from("quotations").select("*", { count: "exact", head: true }),
    supabase.from("quotations").select("total"),
    supabase.from("leads").select("*", { count: "exact", head: true }).in("status", BOOKING_STATUSES),
    supabase.from("payments").select("amount, status"),
    supabase.from("expenses").select("amount"),
  ]);

  const quotedValue = (quotationTotals ?? []).reduce((sum, q) => sum + Number(q.total || 0), 0);
  const revenue = (payments ?? [])
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = (expenses ?? []).reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const profit = revenue - totalExpenses;
  const conversionRate = totalLeads && totalLeads > 0 ? ((bookingsCount ?? 0) / totalLeads) * 100 : null;

  const stats = [
    { label: "Total leads", value: totalLeads ?? 0, sub: `${newLeads ?? 0} new` },
    { label: "Quotations sent", value: quotationsSent ?? 0, sub: formatINR(quotedValue) + " quoted" },
    { label: "Bookings", value: bookingsCount ?? 0, sub: "confirmed or further along" },
    {
      label: "Conversion rate",
      value: conversionRate === null ? "—" : `${conversionRate.toFixed(1)}%`,
      sub: "bookings ÷ leads",
    },
    { label: "Revenue collected", value: formatINR(revenue), sub: "payments marked paid" },
    { label: "Expenses", value: formatINR(totalExpenses), sub: "vendor payouts & costs" },
    { label: "Profit", value: formatINR(profit), sub: "revenue − expenses" },
  ];

  return (
    <div className="p-6 sm:p-10">
      <h1 className="text-2xl font-semibold mb-1">Dashboard</h1>
      <p className="text-sm text-charcoal/60 mb-8">
        Live figures from the database — these are zero until real enquiries and bookings come in.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-black/5 bg-white p-5">
            <p className="text-xs font-medium text-charcoal/50 uppercase tracking-wide mb-2">{s.label}</p>
            <p className="text-2xl font-semibold">{s.value}</p>
            <p className="text-xs text-charcoal/40 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {(totalLeads ?? 0) === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 p-6 text-sm text-charcoal/50">
          No leads yet. Numbers here update automatically the moment someone submits the booking form
          on the live site.
        </div>
      )}
    </div>
  );
}
