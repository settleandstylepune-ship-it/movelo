type Category = { id: string; name: string };

export default function VendorFields({
  categories,
  defaultValues,
}: {
  categories: Category[];
  defaultValues?: {
    name?: string;
    phone?: string;
    category_id?: string | null;
    city?: string | null;
    commission_pct?: number | null;
    status?: string;
    rating?: number | null;
    notes?: string | null;
  };
}) {
  const d = defaultValues ?? {};
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5">
            Name <span className="text-terracotta">*</span>
          </label>
          <input
            name="name"
            required
            defaultValue={d.name}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">
            Phone <span className="text-terracotta">*</span>
          </label>
          <input
            name="phone"
            required
            defaultValue={d.phone}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5">Category</label>
          <select
            name="category_id"
            defaultValue={d.category_id ?? ""}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta bg-white"
          >
            <option value="">Select...</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">City</label>
          <input
            name="city"
            defaultValue={d.city ?? "Pune"}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5">Status</label>
          <select
            name="status"
            defaultValue={d.status ?? "pending_verification"}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta bg-white"
          >
            {["pending_verification", "verified", "active", "inactive", "suspended"].map((s) => (
              <option key={s} value={s}>
                {s.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">Commission %</label>
          <input
            name="commission_pct"
            type="number"
            step="0.01"
            defaultValue={d.commission_pct ?? 15}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5">Rating (0–5)</label>
          <input
            name="rating"
            type="number"
            step="0.1"
            min="0"
            max="5"
            defaultValue={d.rating ?? ""}
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium block mb-1.5">Notes</label>
        <textarea
          name="notes"
          rows={3}
          defaultValue={d.notes ?? ""}
          className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:border-terracotta"
        />
      </div>
    </>
  );
}
