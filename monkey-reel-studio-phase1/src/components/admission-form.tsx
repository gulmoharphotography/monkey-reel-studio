"use client";

import { useState } from "react";

export function AdmissionForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const res = await fetch("/api/admission", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({name, phone, email}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit your enquiry.");
      setMessage("Your admission enquiry has been received. Our team will contact you to confirm the available batch.");
      setName(""); setPhone(""); setEmail("");
    } catch (err) { setMessage(err instanceof Error ? err.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  return <form onSubmit={submit} className="space-y-4">
    <label className="block text-sm font-semibold">Full name<input required value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-forest" placeholder="Enter your full name"/></label>
    <label className="block text-sm font-semibold">Mobile number<input required inputMode="tel" pattern="[+]?[0-9 ()-]{10,16}" value={phone} onChange={e=>setPhone(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-forest" placeholder="+91 98765 43210"/></label>
    <label className="block text-sm font-semibold">Email (optional)<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-forest" placeholder="you@example.com"/></label>
    <button disabled={busy} className="btn w-full disabled:opacity-60">{busy ? "Submitting..." : "Submit admission enquiry"}</button>
    {message && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-forest">{message}</p>}
  </form>;
}
