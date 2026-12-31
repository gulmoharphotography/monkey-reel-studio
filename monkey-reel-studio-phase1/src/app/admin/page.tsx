import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");
  const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
  if(profile?.role!=="admin") redirect("/dashboard");
  const {count}=await supabase.from("admission_enquiries").select("*",{count:"exact",head:true});
  const {data:enquiries}=await supabase.from("admission_enquiries").select("id,full_name,phone,created_at,status").order("created_at",{ascending:false}).limit(20);
  return <main className="container py-10"><Link href="/dashboard" className="text-sm font-bold text-forest">← Dashboard</Link><h1 className="mt-6 text-4xl font-black">Admin Dashboard</h1><div className="card mt-7"><p className="text-sm text-gray-500">Admission enquiries</p><p className="mt-2 text-4xl font-black">{count ?? 0}</p></div><h2 className="mt-8 text-2xl font-black">Recent enquiries</h2><div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-3">Name</th><th className="p-3">Mobile</th><th className="p-3">Status</th></tr></thead><tbody>{(enquiries??[]).map((x:any)=><tr className="border-b last:border-0" key={x.id}><td className="p-3 font-semibold">{x.full_name}</td><td className="p-3">{x.phone}</td><td className="p-3">{x.status}</td></tr>)}</tbody></table>{(!enquiries || enquiries.length===0)&&<p className="p-4 text-gray-500">No enquiries yet.</p>}</div></main>;
}
