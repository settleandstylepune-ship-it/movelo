import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateVendor } from "../actions";
import VendorFields from "../VendorFields";

export default async function EditVendorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: vendor }, { data: categories }] = await Promise.all([
    supabase.from("vendors").select("*").eq("id", id).single(),
    supabase.from("service_categories").select("id, name").order("name"),
  ]);

  if (!vendor) notFound();

  const update = updateVendor.bind(null, id);

  return (
    <div className="p-6 sm:p-10 max-w-2xl">
      <Link href="/admin/vendors" className="text-sm text-charcoal/50 hover:text-terracotta">
        ← Back to vendors
      </Link>
      <h1 className="text-2xl font-semibold mt-2 mb-6">{vendor.name}</h1>

      <form action={update} className="grid gap-5 rounded-2xl border border-black/5 bg-white p-6">
        <VendorFields categories={categories ?? []} defaultValues={vendor} />
        <button
          type="submit"
          className="rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition justify-self-start"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
