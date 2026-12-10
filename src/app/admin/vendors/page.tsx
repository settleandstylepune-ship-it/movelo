import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const STATUS_COLORS: Record<string, string> = {
  pending_verification: "bg-yellow-100 text-yellow-800",
  verified: "bg-blue-100 text-blue-800",
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-600",
  suspended: "bg-red-100 text-red-700",
};

export default async function VendorsPage() {
  const supabase = await createClient();
  const { data: vendors, error } = await supabase
    .from("vendors")
    .select("id, name, phone, city, status, commission_pct, rating, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 sm:p-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Vendors</h1>
        <Link
          href="/admin/vendors/new"
          className="rounded-full bg-terracotta text-white text-sm font-semibold px-4 py-2 hover:bg-terracotta-dark transition"
        >
          + Add vendor
        </Link>
      </div>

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
              <th className="px-5 py-3 font-medium">City</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Commission</th>
              <th className="px-5 py-3 font-medium">Rating</th>
            </tr>
          </thead>
          <tbody>
            {(vendors ?? []).map((v) => (
              <tr key={v.id} className="border-t border-black/5 hover:bg-black/[0.015]">
                <td className="px-5 py-3 font-medium">
                  <Link href={`/admin/vendors/${v.id}`} className="hover:text-terracotta">
                    {v.name}
                  </Link>
                </td>
                <td className="px-5 py-3 text-charcoal/70">{v.phone}</td>
                <td className="px-5 py-3 text-charcoal/70">{v.city ?? "—"}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLORS[v.status] ?? "bg-gray-100"}`}>
                    {v.status.replaceAll("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-3">{v.commission_pct}%</td>
                <td className="px-5 py-3">{v.rating ?? "—"}</td>
              </tr>
            ))}
            {(vendors ?? []).length === 0 && !error && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-charcoal/40">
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
