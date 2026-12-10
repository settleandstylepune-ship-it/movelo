"use server";

import { createClient } from "@/lib/supabase/server";

export type BookingFormState = {
  ok: boolean;
  error?: string;
  reference?: string;
};

export async function submitEnquiry(
  _prevState: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const locality = String(formData.get("locality") || "").trim();
  const propertyType = String(formData.get("property_type") || "").trim();
  const bhk = String(formData.get("bhk") || "").trim();
  const moveInDate = String(formData.get("move_in_date") || "").trim();
  const bookingMode = String(formData.get("booking_mode") || "").trim();
  const notes = String(formData.get("notes") || "").trim();

  if (!name || !phone) {
    return { ok: false, error: "Name and mobile number are required." };
  }
  if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
    return { ok: false, error: "Please enter a valid mobile number." };
  }

  const supabase = await createClient();

  const combinedNotes = notes
    ? `${notes}\n\n[Booking mode: ${bookingMode || "not specified"}]`
    : `[Booking mode: ${bookingMode || "not specified"}]`;

  const { data, error } = await supabase.rpc("create_lead_enquiry", {
    p_name: name,
    p_phone: phone,
    p_city: city || null,
    p_locality: locality || null,
    p_property_type: propertyType || null,
    p_bhk: bhk || null,
    p_move_in_date: moveInDate || null,
    p_notes: combinedNotes,
    p_lead_source: "website",
  });

  if (error || !data?.[0]) {
    return { ok: false, error: "Something went wrong saving your enquiry. Please try again or WhatsApp us." };
  }

  return { ok: true, reference: data[0].reference };
}
