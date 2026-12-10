import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createVendor } from "../actions";
import VendorFields from "../VendorFields";

export default async function NewVendorPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("service_categories")
    .select("id, name")
    .order("name");

  return (
    <div className="p-6 sm:p-10 max-w-2xl">
      <Link href="/admin/vendors" className="text-sm text-charcoal/50 hover:text-terracotta">
        ← Back to vendors
      </Link>
      <h1 className="text-2xl font-semibold mt-2 mb-6">Add vendor</h1>

      <form action={createVendor} className="grid gap-5 rounded-2xl border border-black/5 bg-white p-6">
        <VendorFields categories={categories ?? []} />
        <button
          type="submit"
          className="rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition justify-self-start"
        >
          Create vendor
        </button>
      </form>
    </div>
  );
}
