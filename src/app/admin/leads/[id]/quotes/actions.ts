"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createQuotation(leadId: string, formData: FormData) {
  const supabase = await createClient();

  const serviceIds = formData.getAll("service_id") as string[];
  const descriptions = formData.getAll("description") as string[];
  const quantities = formData.getAll("quantity") as string[];
  const unitPrices = formData.getAll("unit_price") as string[];

  const discount = Number(formData.get("discount") || 0);
  const tax = Number(formData.get("tax") || 0);
  const coordinationFee = Number(formData.get("coordination_fee") || 0);

  const items = descriptions
    .map((description, i) => ({
      service_id: serviceIds[i] || null,
      description: description?.trim() || null,
      quantity: Number(quantities[i] || 1),
      unit_price: Number(unitPrices[i] || 0),
    }))
    .filter((item) => item.description && item.unit_price > 0);

  if (items.length === 0) {
    throw new Error("Add at least one line item with a price.");
  }

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
  const total = Math.max(0, subtotal - discount + tax + coordinationFee);

  const { data: quotation, error: quoteError } = await supabase
    .from("quotations")
    .insert({
      lead_id: leadId,
      subtotal,
      discount,
      tax,
      coordination_fee: coordinationFee,
      total,
    })
    .select("id")
    .single();

  if (quoteError || !quotation) {
    throw new Error(`Could not create quotation: ${quoteError?.message}`);
  }

  const { error: itemsError } = await supabase.from("quotation_items").insert(
    items.map((item) => ({ ...item, quotation_id: quotation.id }))
  );

  if (itemsError) {
    throw new Error(`Quotation created but items failed: ${itemsError.message}`);
  }

  // Log it on the lead's activity timeline
  await supabase.from("lead_activities").insert({
    lead_id: leadId,
    activity_type: "quote_sent",
    notes: `Quotation created: ₹${total.toFixed(2)} (${items.length} item${items.length > 1 ? "s" : ""})`,
  });

  revalidatePath(`/admin/leads/${leadId}`);
  redirect(`/admin/leads/${leadId}`);
}
