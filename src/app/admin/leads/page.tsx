import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  CONTACTED: "bg-amber-100 text-amber-700",
  INTERESTED: "bg-amber-100 text-amber-700",
  SITE_INSPECTION: "bg-amber-100 text-amber-700",
  QUOTE_PENDING: "bg-purple-100 text-purple-700",
  QUOTE_SENT: "bg-purple-100 text-purple-700",
  NEGOTIATION: "bg-purple-100 text-purple-700",
  BOOKING_CONFIRMED: "bg-green-100 text-green-700",
  ADVANCE_RECEIVED: "bg-green-100 text-green-700",
  SERVICE_SCHEDULED: "bg-green-100 text-green-700",
  IN_PROGRESS: "bg-green-100 text-green-700",
  COMPLETED: "bg-charcoal/10 text-charcoal",
  PAYMENT_PENDING: "bg-red-100 text-red-700",
  CLOSED_WON: "bg-green-100 text-green-700",
  CLOSED_LOST: "bg-red-100 text-red-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("leads")
    .select("id, name, phone, city, locality, status, lead_source, follow_up_date, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (status) query = query.eq("status", status);
  if (q) query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%`);

  const { data: leads, error } = await query;

  const { count: totalCount } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true });

  const { count: newCount } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("status", "NEW");

  return (
    <div className="p-6 sm:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Leads</h1>
          <p className="text-sm text-charcoal/60">
            {totalCount ?? 0} total · {newCount ?? 0} new
          </p>
        </div>
      </div>

      <form className="flex flex-wrap gap-3 mb-6" method="get">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search name or phone..."
          className="rounded-xl border border-black/10 px-4 py-2 text-sm w-64 outline-none focus:border-terracotta"
        />
        <select
          name="status"
          defaultValue={status || ""}
          className="rounded-xl border border-black/10 px-4 py-2 text-sm bg-white outline-none focus:border-terracotta"
        >
          <option value="">All statuses</option>
          {Object.keys(STATUS_COLORS).map((s) => (
            <option key={s} value={s}>
              {s.replaceAll("_", " ")}
            </option>
          ))}
        </select>
        <button className="rounded-xl bg-charcoal text-white text-sm font-medium px-4 py-2">
          Filter
        </button>
      </form>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-4">
          Could not load leads: {error.message}
        </div>
      )}

      <div className="rounded-2xl border border-black/5 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/[0.02] text-left text-charcoal/50">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Source</th>
              <th className="px-5 py-3 font-medium">Received</th>
            </tr>
          </thead>
          <tbody>
            {(leads ?? []).map((lead) => (
              <tr key={lead.id} className="border-t border-black/5 hover:bg-black/[0.015]">
                <td className="px-5 py-3">
                  <Link href={`/admin/leads/${lead.id}`} className="font-medium hover:text-terracotta">
                    {lead.name}
                  </Link>
                </td>
                <td className="px-5 py-3 text-charcoal/70">{lead.phone}</td>
                <td className="px-5 py-3 text-charcoal/70">
                  {[lead.locality, lead.city].filter(Boolean).join(", ") || "—"}
                </td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLORS[lead.status] || "bg-black/5"}`}>
                    {lead.status.replaceAll("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-3 text-charcoal/50">{lead.lead_source || "—"}</td>
                <td className="px-5 py-3 text-charcoal/50">
                  {new Date(lead.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </td>
              </tr>
            ))}
            {(leads ?? []).length === 0 && !error && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-charcoal/40">
                  No leads yet — they'll appear here as soon as someone books on the website.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
