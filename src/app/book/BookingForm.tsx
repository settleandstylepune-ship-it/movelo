"use client";

import { useActionState } from "react";
import { submitEnquiry, type BookingFormState } from "./actions";

const initialState: BookingFormState = { ok: false };

export default function BookingForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);

  if (state.ok) {
    return (
      <div className="rounded-2xl border border-terracotta/30 bg-terracotta/5 p-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Enquiry received 🎉</h2>
        <p className="text-charcoal/70 mb-4">
          Your reference number is
        </p>
        <p className="text-2xl font-mono font-semibold text-terracotta mb-4">{state.reference}</p>
        <p className="text-sm text-charcoal/60">
          Our move coordinator will call or WhatsApp you within a few hours to understand your
          requirements and share a quote.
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
        <Field label="Full name" name="name" required />
        <Field label="Mobile number" name="phone" type="tel" required />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="City" name="city" defaultValue="Pune" required />
        <Field label="Locality" name="locality" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <SelectField
          label="Property type"
          name="property_type"
          options={["Rented", "Owned", "Newly constructed", "Not sure yet"]}
        />
        <SelectField label="BHK" name="bhk" options={["1 BHK", "2 BHK", "3 BHK", "4+ BHK", "Villa / Independent house"]} />
      </div>

      <Field label="Move-in / shifting date" name="move_in_date" type="date" />

      <fieldset>
        <legend className="text-sm font-medium mb-2">What do you need?</legend>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          {[
            { value: "individual", label: "Individual services" },
            { value: "custom", label: "Custom home setup" },
            { value: "complete", label: "Complete move-in package" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 rounded-xl border border-black/10 px-4 py-3 cursor-pointer has-checked:border-terracotta has-checked:bg-terracotta/5"
            >
              <input type="radio" name="booking_mode" value={opt.value} defaultChecked={opt.value === "custom"} />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="text-sm font-medium block mb-1.5">Special instructions (optional)</label>
        <textarea
          name="notes"
          rows={3}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          placeholder="Anything we should know — fragile items, access restrictions, preferred timing..."
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-terracotta text-white font-semibold px-6 py-3.5 hover:bg-terracotta-dark transition disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Submit enquiry"}
      </button>

      <p className="text-xs text-charcoal/50 text-center">
        Prefer WhatsApp or a call? <a href="https://wa.me/910000000000" className="underline">WhatsApp us</a> or call
        us directly — we'll respond within a few hours either way.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1.5">
        {label} {required && <span className="text-terracotta">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
      />
    </div>
  );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1.5">{label}</label>
      <select
        name={name}
        className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta bg-white"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
