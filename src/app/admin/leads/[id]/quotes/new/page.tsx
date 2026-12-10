import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createQuotation } from "../actions";

export default async function NewQuotationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: lead }, { data: services }] = await Promise.all([
    supabase.from("leads").select("id, name, phone").eq("id", id).single(),
    supabase.from("services").select("id, name").eq("active", true).order("name"),
  ]);

  if (!lead) notFound();

  const create = createQuotation.bind(null, id);

  return (
    <div className="p-6 sm:p-10 max-w-3xl">
      <Link href={`/admin/leads/${id}`} className="text-sm text-charcoal/50 hover:text-terracotta">
        ← Back to {lead.name}
      </Link>
      <h1 className="text-2xl font-semibold mt-2 mb-6">New quotation</h1>

      <form action={create} className="rounded-2xl border border-black/5 bg-white p-6 grid gap-5">
        <div>
          <p className="text-sm font-medium mb-3">Line items</p>
          <div className="grid gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="grid grid-cols-[1fr_2fr_70px_110px] gap-2">
                <select
                  name="service_id"
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm bg-white"
                  defaultValue=""
                >
                  <option value="">—</option>
                  {(services ?? []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <input
                  name="description"
                  placeholder="Description"
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <input
                  name="quantity"
                  type="number"
                  defaultValue={1}
                  min={1}
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
                <input
                  name="unit_price"
                  type="number"
                  step="0.01"
                  placeholder="₹ price"
                  className="rounded-xl border border-black/10 px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-charcoal/40 mt-2">
            Leave rows blank if not needed — only rows with a description and price are saved.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1.5">Discount (₹)</label>
            <input
              name="discount"
              type="number"
              step="0.01"
              defaultValue={0}
              className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Tax (₹)</label>
            <input
              name="tax"
              type="number"
              step="0.01"
              defaultValue={0}
              className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1.5">Coordination fee (₹)</label>
            <input
              name="coordination_fee"
              type="number"
              step="0.01"
              defaultValue={0}
              className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition justify-self-start"
        >
          Create quotation
        </button>
      </form>
    </div>
  );
}
