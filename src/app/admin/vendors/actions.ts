"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function parsePhone(phone: string) {
  return /^[0-9+\-\s]{7,15}$/.test(phone);
}

export async function createVendor(formData: FormData): Promise<void> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const categoryId = String(formData.get("category_id") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const commissionPct = String(formData.get("commission_pct") || "").trim();
  const status = String(formData.get("status") || "pending_verification").trim();
  const notes = String(formData.get("notes") || "").trim();

  if (!name || !phone) throw new Error("Name and phone are required.");
  if (!parsePhone(phone)) throw new Error("Please enter a valid phone number.");

  const supabase = await createClient();
  const { error } = await supabase.from("vendors").insert({
    name,
    phone,
    category_id: categoryId || null,
    city: city || null,
    commission_pct: commissionPct ? Number(commissionPct) : 15.0,
    status,
    notes: notes || null,
  });

  if (error) {
    throw new Error(`Could not create vendor: ${error.message}`);
  }

  revalidatePath("/admin/vendors");
  redirect("/admin/vendors");
}

export async function updateVendor(vendorId: string, formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const categoryId = String(formData.get("category_id") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const commissionPct = String(formData.get("commission_pct") || "").trim();
  const status = String(formData.get("status") || "").trim();
  const rating = String(formData.get("rating") || "").trim();
  const notes = String(formData.get("notes") || "").trim();

  const supabase = await createClient();
  await supabase
    .from("vendors")
    .update({
      name,
      phone,
      category_id: categoryId || null,
      city: city || null,
      commission_pct: commissionPct ? Number(commissionPct) : null,
      status,
      rating: rating ? Number(rating) : null,
      notes: notes || null,
      verified_at: status === "verified" || status === "active" ? new Date().toISOString() : undefined,
    })
    .eq("id", vendorId);

  revalidatePath("/admin/vendors");
  revalidatePath(`/admin/vendors/${vendorId}`);
}
