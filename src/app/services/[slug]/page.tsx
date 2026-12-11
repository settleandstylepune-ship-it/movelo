import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const CATEGORY_IMAGES: Record<string, string> = {
  Cleaning: "https://images.unsplash.com/photo-1492138645880-160f6a5136fa?w=1200&q=70&auto=format&fit=crop",
  Moving: "https://images.unsplash.com/photo-1663625318264-695d2d04f11a?w=1200&q=70&auto=format&fit=crop",
  "Setup & organization": "https://images.unsplash.com/photo-1769745241584-be9b8227e126?w=1200&q=70&auto=format&fit=crop",
  Installation: "https://images.pexels.com/photos/5805489/pexels-photo-5805489.jpeg?w=1200&auto=compress",
  Essentials: "https://images.pexels.com/photos/702146/pexels-photo-702146.jpeg?w=1200&auto=compress",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: service } = await supabase.from("services").select("name").eq("slug", slug).maybeSingle();
  return { title: service ? `${service.name} — Settle & Style` : "Service — Settle & Style" };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: service } = await supabase
    .from("services")
    .select("id, name, description, unit, base_price, service_categories(name)")
    .eq("slug", slug)
    .maybeSingle();

  if (!service) notFound();

  const categoryName = Array.isArray(service.service_categories)
    ? service.service_categories[0]?.name
    : (service.service_categories as { name?: string } | null)?.name;
  const image = (categoryName && CATEGORY_IMAGES[categoryName]) || CATEGORY_IMAGES.Cleaning;

  const { data: related } = await supabase
    .from("services")
    .select("id, name, slug")
    .neq("id", service.id)
    .limit(5);

  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <nav className="text-sm text-charcoal/50 mb-6">
        <Link href="/services" className="hover:text-terracotta">All services</Link>
        {categoryName ? <> / <span>{categoryName}</span></> : null}
      </nav>

      <div className="relative aspect-[16/7] rounded-2xl overflow-hidden mb-8">
        <img src={image} alt={service.name} className="h-full w-full object-cover" />
      </div>

      <h1 className="text-3xl font-semibold tracking-tight mb-3">{service.name}</h1>
      <p className="text-charcoal/70 mb-8 max-w-xl">
        {service.description ?? "Details for this service are being added — request a quote and our coordinator will confirm scope and pricing."}
      </p>

      <div className="rounded-2xl border border-black/5 bg-white p-6 mb-10">
        <p className="text-sm text-charcoal/50 mb-1">Pricing</p>
        <p className="font-semibold">
          {service.base_price
            ? `From ₹${Number(service.base_price).toLocaleString("en-IN")}${service.unit ? ` / ${service.unit}` : ""}`
            : "Priced per home — request a free, no-obligation quote"}
        </p>
      </div>

      <Link
        href="/book"
        className="inline-block rounded-full bg-terracotta text-white font-semibold px-6 py-3 hover:bg-terracotta-dark transition"
      >
        Book this service
      </Link>

      {related && related.length > 0 && (
        <div className="mt-14 border-t border-black/5 pt-8">
          <h2 className="font-semibold mb-4">Other services you might need</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/services/${r.slug}`}
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm hover:border-terracotta"
              >
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
