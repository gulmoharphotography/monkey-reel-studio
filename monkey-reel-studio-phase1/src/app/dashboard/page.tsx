import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("full_name, role").eq("id", user.id).maybeSingle();
  return <main className="container py-10">
    <Link href="/" className="text-sm font-bold text-forest">← Website home</Link>
    <div className="mt-8"><p className="text-xs font-black uppercase tracking-widest text-forest">Learning portal</p><h1 className="mt-2 text-4xl font-black">Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}</h1><p className="mt-3 text-gray-600">Your Monkey Reel Studio dashboard.</p></div>
    <div className="mt-8 grid gap-4 md:grid-cols-3"><div className="card"><p className="text-sm text-gray-500">Account role</p><p className="mt-2 text-2xl font-black capitalize">{profile?.role ?? "Student"}</p></div><div className="card"><p className="text-sm text-gray-500">Course</p><p className="mt-2 text-xl font-black">Mobile Reel Mastery</p></div><div className="card"><p className="text-sm text-gray-500">Course access</p><p className="mt-2 text-xl font-black">Pending admission</p></div></div>
    {profile?.role === "admin" && <Link className="btn mt-6" href="/admin">Open Admin Dashboard</Link>}
    <p className="mt-8 text-sm text-gray-500">Course lessons and paid access will be enabled in Phase 2 after admission and payment workflows are configured.</p>
  </main>;
}
