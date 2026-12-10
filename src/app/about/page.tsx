export const metadata = { title: "About us — Settle & Style" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="text-3xl font-semibold tracking-tight mb-6">About Settle &amp; Style</h1>

      <div className="relative aspect-[16/7] rounded-2xl overflow-hidden mb-10">
        <img
          src="https://images.unsplash.com/photo-1492138645880-160f6a5136fa?w=1200&q=70&auto=format&fit=crop"
          alt="A calm, settled living room"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="prose prose-sm max-w-none">
        <p>
          Moving into a new home in Pune usually means juggling five or six different people —
          a cleaner, a packers-and-movers crew, an electrician, a carpenter for furniture
          assembly, and someone to help organize the kitchen and wardrobes. Settle &amp; Style
          exists so that you deal with one coordinator instead.
        </p>
        <p>
          We&apos;re an asset-light, managed home-services platform: we don&apos;t own trucks or
          employ every tradesperson ourselves. Instead, we build and verify a network of vendor
          partners across cleaning, moving, installation and home organization, and coordinate
          them on your behalf — one quote, one point of contact, one team managing the whole job.
        </p>
        <p>
          We&apos;re starting in Pune, focused on renters moving into a new flat, buyers settling
          into a newly constructed home, and families relocating from another city. As we grow,
          we plan to expand the same model to other Indian cities.
        </p>
        <h2>Our approach</h2>
        <ul>
          <li>Verify every vendor partner before they&apos;re assigned to a customer&apos;s home.</li>
          <li>Give you an itemized quotation before any work begins — no surprise charges.</li>
          <li>Let you book individual services, a custom mix, or a complete move-in package — never force a bundle.</li>
          <li>Track every job from enquiry through completion, so nothing falls through the cracks.</li>
        </ul>
        <p>
          We&apos;re early — building this network and this platform from the ground up. If
          you&apos;re moving into a home in Pune, we&apos;d like the chance to make it easy.
        </p>
      </div>
    </main>
  );
}
