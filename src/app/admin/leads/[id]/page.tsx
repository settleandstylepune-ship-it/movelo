import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { updateLeadStatus, addLeadNote } from "./actions";

const STATUSES = [
  "NEW","CONTACTED","INTERESTED","SITE_INSPECTION","QUOTE_PENDING","QUOTE_SENT",
  "NEGOTIATION","BOOKING_CONFIRMED","ADVANCE_RECEIVED","SERVICE_SCHEDULED",
  "IN_PROGRESS","COMPLETED","PAYMENT_PENDING","CLOSED_WON","CLOSED_LOST","CANCELLED",
];

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: lead } = await supabase.from("leads").select("*").eq("id", id).single();
  if (!lead) notFound();

  const { data: activities } = await supabase
    .from("lead_activities")
    .select("*")
    .eq("lead_id", id)
    .order("created_at", { ascending: false });

  const { data: quotations } = await supabase
    .from("quotations")
    .select("id, subtotal, discount, tax, coordination_fee, total, accepted, created_at")
    .eq("lead_id", id)
    .order("created_at", { ascending: false });

  const updateStatusWithId = updateLeadStatus.bind(null, id);
  const addNoteWithId = addLeadNote.bind(null, id);

  return (
    <div className="p-6 sm:p-10 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">{lead.name}</h1>
        <p className="text-sm text-charcoal/60">
          {lead.phone} · {[lead.locality, lead.city].filter(Boolean).join(", ")}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl border border-black/5 bg-white p-5">
          <h2 className="font-semibold text-sm mb-3">Lead details</h2>
          <dl className="space-y-2 text-sm">
            <Row label="Property type" value={lead.property_type} />
            <Row label="BHK" value={lead.bhk} />
            <Row label="Move-in date" value={lead.move_in_date} />
            <Row label="Budget" value={lead.budget ? `₹${lead.budget}` : null} />
            <Row label="Source" value={lead.lead_source} />
            <Row label="Follow-up date" value={lead.follow_up_date} />
          </dl>
          {lead.notes && (
            <div className="mt-4 pt-4 border-t border-black/5">
              <p className="text-xs font-medium text-charcoal/50 mb-1">Notes</p>
              <p className="text-sm whitespace-pre-wrap">{lead.notes}</p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-black/5 bg-white p-5">
          <h2 className="font-semibold text-sm mb-3">Status</h2>
          <form action={updateStatusWithId} className="flex gap-2">
            <select
              name="status"
              defaultValue={lead.status}
              className="flex-1 rounded-xl border border-black/10 px-3 py-2 text-sm bg-white"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replaceAll("_", " ")}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-terracotta text-white text-sm font-medium px-4 py-2 hover:bg-terracotta-dark">
              Update
            </button>
          </form>

          <div className="mt-6 flex gap-3 text-sm">
            <a
              href={`tel:${lead.phone}`}
              className="flex-1 text-center rounded-xl border border-black/10 py-2 font-medium hover:border-charcoal/40"
            >
              Call
            </a>
            <a
              href={`https://wa.me/91${lead.phone.replace(/\D/g, "").slice(-10)}`}
              target="_blank"
              className="flex-1 text-center rounded-xl border border-black/10 py-2 font-medium hover:border-charcoal/40"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-black/5 bg-white p-5 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">Quotations</h2>
          <a
            href={`/admin/leads/${id}/quotes/new`}
            className="text-xs font-semibold text-terracotta hover:underline"
          >
            + New quotation
          </a>
        </div>
        <ul className="space-y-2">
          {(quotations ?? []).map((q) => (
            <li key={q.id} className="flex items-center justify-between text-sm border-t border-black/5 pt-2 first:border-t-0 first:pt-0">
              <span>
                ₹{Number(q.total).toLocaleString("en-IN")}{" "}
                <span className="text-charcoal/40">· {new Date(q.created_at).toLocaleDateString("en-IN")}</span>
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${q.accepted ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                {q.accepted ? "Accepted" : "Pending"}
              </span>
            </li>
          ))}
          {(quotations ?? []).length === 0 && (
            <p className="text-sm text-charcoal/40">No quotations yet.</p>
          )}
        </ul>
      </div>

      <div className="rounded-2xl border border-black/5 bg-white p-5">
        <h2 className="font-semibold text-sm mb-3">Activity</h2>
        <form action={addNoteWithId} className="flex gap-2 mb-5">
          <input
            name="note"
            placeholder="Add a note..."
            className="flex-1 rounded-xl border border-black/10 px-3 py-2 text-sm"
          />
          <button className="rounded-xl bg-charcoal text-white text-sm font-medium px-4 py-2">Add</button>
        </form>
        <ul className="space-y-3">
          {(activities ?? []).map((a) => (
            <li key={a.id} className="text-sm border-l-2 border-terracotta/30 pl-3">
              <p>{a.notes}</p>
              <p className="text-xs text-charcoal/40">
                {new Date(a.created_at).toLocaleString("en-IN")}
              </p>
            </li>
          ))}
          {(activities ?? []).length === 0 && (
            <p className="text-sm text-charcoal/40">No activity yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="flex justify-between">
      <dt className="text-charcoal/50">{label}</dt>
      <dd className="font-medium">{value || "—"}</dd>
    </div>
  );
}
