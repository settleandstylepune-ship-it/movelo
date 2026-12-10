export const metadata = { title: "Privacy Policy — Settle & Style" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 prose prose-sm prose-headings:font-semibold">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Privacy Policy</h1>
      <p className="text-charcoal/50 text-sm mb-10">Last updated: December 2026</p>

      <h2>1. Who we are</h2>
      <p>
        Settle & Style (&quot;we&quot;, &quot;us&quot;) is a home-setup and relocation services platform operating in
        Pune, Maharashtra, India. We coordinate independent service-provider partners (vendors) to deliver
        cleaning, packing &amp; moving, installation and home-setup services on your behalf.
      </p>

      <h2>2. Information we collect</h2>
      <p>When you submit an enquiry or booking, we collect:</p>
      <ul>
        <li>Your name and phone number</li>
        <li>Your city, locality, property type, BHK and move-in date</li>
        <li>Any notes or special instructions you provide</li>
        <li>Service choices (individual service, custom setup, or complete package)</li>
      </ul>
      <p>
        If you log in to our admin or partner systems, we also collect your email address and authentication
        details through our database provider (Supabase).
      </p>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To contact you about your enquiry, prepare a quotation, and schedule your service</li>
        <li>To assign and coordinate verified vendor partners for your job</li>
        <li>To send you booking confirmations, updates, and service-related communication via phone, WhatsApp, or email</li>
        <li>To improve our services and internal operations</li>
      </ul>

      <h2>4. Sharing with vendor partners</h2>
      <p>
        We share the minimum information necessary (your name, phone number, address/locality, and job details)
        with the specific vendor partner(s) assigned to your booking, so they can carry out the work. We do not
        sell your personal information to third parties.
      </p>

      <h2>5. Data storage and security</h2>
      <p>
        Your data is stored with Supabase (a managed Postgres database provider) with access-control rules that
        restrict who can view or modify records. We do not expose database credentials in our website code.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal data by contacting us using the
        details on our <a href="/contact">Contact page</a>. We will respond within a reasonable time.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date above reflects the most
        recent revision.
      </p>

      <h2>8. Contact</h2>
      <p>
        For privacy-related questions, reach us via the details on our <a href="/contact">Contact page</a>.
      </p>
    </main>
  );
}
