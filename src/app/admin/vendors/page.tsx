import { createClient } from "@/lib/supabase/server";

export default async function VendorsPage() {
  const supabase = await createClient();
  const { data: vendors, error } = await supabase
    .from("vendors")
    .select("id, name, phone, status, commission_pct, rating, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 sm:p-10">
      <h1 className="text-2xl font-semibold mb-6">Vendors</h1>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-4">
          Could not load vendors: {error.message}
        </div>
      )}

      <div className="rounded-2xl border border-black/5 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black/[0.02] text-left text-charcoal/50">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Phone</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Commission</th>
              <th className="px-5 py-3 font-medium">Rating</th>
            </tr>
          </thead>
          <tbody>
            {(vendors ?? []).map((v) => (
              <tr key={v.id} className="border-t border-black/5">
                <td className="px-5 py-3 font-medium">{v.name}</td>
                <td className="px-5 py-3 text-charcoal/70">{v.phone}</td>
                <td className="px-5 py-3">{v.status.replaceAll("_", " ")}</td>
                <td className="px-5 py-3">{v.commission_pct}%</td>
                <td className="px-5 py-3">{v.rating ?? "—"}</td>
              </tr>
            ))}
            {(vendors ?? []).length === 0 && !error && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-charcoal/40">
                  No vendors onboarded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
