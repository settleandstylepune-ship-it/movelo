"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateLeadStatus(leadId: string, formData: FormData) {
  const status = String(formData.get("status"));
  const supabase = await createClient();

  await supabase.from("leads").update({ status, updated_at: new Date().toISOString() }).eq("id", leadId);

  await supabase.from("lead_activities").insert({
    lead_id: leadId,
    activity_type: "status_change",
    notes: `Status changed to ${status}`,
  });

  revalidatePath(`/admin/leads/${leadId}`);
  revalidatePath("/admin/leads");
}

export async function addLeadNote(leadId: string, formData: FormData) {
  const note = String(formData.get("note") || "").trim();
  if (!note) return;

  const supabase = await createClient();
  await supabase.from("lead_activities").insert({
    lead_id: leadId,
    activity_type: "note",
    notes: note,
  });

  revalidatePath(`/admin/leads/${leadId}`);
}
