"use client";

import { useActionState } from "react";
import { submitVendorApplication, type PartnerFormState } from "./actions";

const initialState: PartnerFormState = { ok: false };

const CATEGORIES = ["Cleaning", "Moving", "Setup & organization", "Installation", "Essentials"];

export default function PartnerForm() {
  const [state, formAction, pending] = useActionState(submitVendorApplication, initialState);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Application received 🎉</h2>
        <p className="text-charcoal/70 mb-4">Your reference number is</p>
        <p className="text-2xl font-mono font-semibold text-terracotta mb-4">{state.reference}</p>
        <p className="text-sm text-charcoal/60">
          Our partnerships team will call you within 2 business days to verify your details and
          explain how jobs, payouts and commission work.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-5">
      {state.error && (
        <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
          {state.error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5">
            Your name / business name <span className="text-terracotta">*</span>
          </label>
          <input
            name="name"
            required
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">
            Mobile number <span className="text-terracotta">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            required
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5">What do you do?</label>
          <select
            name="category"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta bg-white"
          >
            <option value="">Select...</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">City you operate in</label>
          <input
            name="city"
            defaultValue="Pune"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium block mb-1.5">Tell us about your experience (optional)</label>
        <textarea
          name="notes"
          rows={3}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          placeholder="Years of experience, team size, areas you cover..."
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-terracotta text-white font-semibold px-6 py-3.5 hover:bg-terracotta-dark transition disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Apply to become a partner"}
      </button>
    </form>
  );
}
