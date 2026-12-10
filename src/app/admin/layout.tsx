import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /admin/login renders its own full-page layout without this chrome.
  if (!user) {
    return <>{children}</>;
  }

  async function signOut() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="flex">
        <aside className="w-56 border-r border-black/5 min-h-screen p-5 hidden sm:block">
          <div className="font-semibold mb-8">
            Settle &amp; <span className="text-terracotta">Style</span>{" "}
            <span className="text-xs font-normal text-charcoal/40 block">admin</span>
          </div>
          <nav className="space-y-1 text-sm">
            <Link href="/admin" className="block rounded-lg px-3 py-2 hover:bg-black/5 font-medium">
              Dashboard
            </Link>
            <Link href="/admin/leads" className="block rounded-lg px-3 py-2 hover:bg-black/5 font-medium">
              Leads
            </Link>
            <Link href="/admin/vendors" className="block rounded-lg px-3 py-2 hover:bg-black/5 font-medium">
              Vendors
            </Link>
          </nav>
          <form action={signOut} className="mt-10">
            <button className="text-sm text-charcoal/50 hover:text-charcoal">Sign out</button>
          </form>
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
