"use server";

import { createClient } from "@/lib/supabase/server";

export type PartnerFormState = {
  ok: boolean;
  error?: string;
  reference?: string;
};

export async function submitVendorApplication(
  _prevState: PartnerFormState,
  formData: FormData
): Promise<PartnerFormState> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const notes = String(formData.get("notes") || "").trim();

  if (!name || !phone) {
    return { ok: false, error: "Name and mobile number are required." };
  }
  if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
    return { ok: false, error: "Please enter a valid mobile number." };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("create_vendor_application", {
    p_name: name,
    p_phone: phone,
    p_category_name: category || null,
    p_city: city || null,
    p_notes: notes || null,
  });

  if (error || !data?.[0]) {
    return { ok: false, error: "Something went wrong submitting your application. Please try again or WhatsApp us." };
  }

  return { ok: true, reference: data[0].reference };
}
