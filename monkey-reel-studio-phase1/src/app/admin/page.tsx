import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ADMIN_EMAILS = new Set(["gulmoharphotography@gmail.com", "ronakjayani302@gmail.com"]);

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const email = String(user.email ?? "").trim().toLowerCase();
  if (!ADMIN_EMAILS.has(email)) redirect("/dashboard");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "admin") redirect("/dashboard");

  const { count } = await supabase.from("admission_enquiries").select("*", { count: "exact", head: true });
  const { data: enquiries, error } = await supabase.from("admission_enquiries")
    .select("id,full_name,phone,email,created_at,payment_reference,payment_status")
    .order("created_at", { ascending: false }).limit(50);

  return <main className="container py-10">
    <Link href="/dashboard" className="text-sm font-bold text-forest">← Dashboard</Link>
    <h1 className="mt-6 text-4xl font-black">Admin Dashboard</h1>
    <p className="mt-2 text-sm text-gray-600">Signed in as {email}</p>
    <div className="card mt-7"><p className="text-sm text-gray-500">Admission submissions</p><p className="mt-2 text-4xl font-black">{count ?? 0}</p></div>
    <h2 className="mt-8 text-2xl font-black">Payment references for manual verification</h2>
    <p className="mt-2 text-sm text-gray-600">Verify each UTR against your bank/UPI statement. A submitted reference is not proof of payment.</p>
    <div className="card mt-4 overflow-x-auto">
      {error ? <p className="p-4 text-red-700">Unable to load admission submissions.</p> : <table className="w-full text-left text-sm">
        <thead><tr className="border-b"><th className="p-3">Student</th><th className="p-3">Mobile</th><th className="p-3">Email</th><th className="p-3">UPI UTR / Ref</th><th className="p-3">Payment status</th><th className="p-3">Submitted</th></tr></thead>
        <tbody>{(enquiries ?? []).map((x: any) => <tr className="border-b last:border-0" key={x.id}>
          <td className="p-3 font-semibold">{x.full_name}</td><td className="p-3">{x.phone}</td><td className="p-3">{x.email || "—"}</td>
          <td className="p-3 font-mono">{x.payment_reference || "—"}</td><td className="p-3">{x.payment_status || "pending"}</td>
          <td className="p-3">{new Date(x.created_at).toLocaleString("en-IN")}</td>
        </tr>)}</tbody>
      </table>}
      {(!error && (!enquiries || enquiries.length === 0)) && <p className="p-4 text-gray-500">No admission submissions yet.</p>}
    </div>
  </main>;
}
