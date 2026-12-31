"use client";
import { useMemo, useState } from "react";

const UPI_ID = "Gulmoharphotography-1@okhdfcbank";
const UPI_URI = "upi://pay?pa=Gulmoharphotography-1%40okhdfcbank&pn=Gulmohar%20Photography&am=4500.00&cu=INR&tn=Mobile%20Reel%20Mastery%20Course";

export function AdmissionForm() {
  const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [email,setEmail]=useState(""); const [reference,setReference]=useState("");
  const [message,setMessage]=useState(""); const [success,setSuccess]=useState(false); const [busy,setBusy]=useState(false);
  const qr = useMemo(()=>`https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(UPI_URI)}`,[]);
  async function submit(e:React.FormEvent) {
    e.preventDefault(); if(busy)return; setBusy(true); setMessage(""); setSuccess(false);
    try {
      const res=await fetch("/api/admission",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:name.trim(),phone:phone.trim(),email:email.trim(),payment_reference:reference.trim()})});
      const data=await res.json(); if(!res.ok)throw new Error(data.error||"Submission failed.");
      setSuccess(true); setMessage("Payment reference submitted. Your seat will be confirmed only after payment verification by our team.");
      setName("");setPhone("");setEmail("");setReference("");
    } catch(err) {setMessage(err instanceof Error?err.message:"Unable to submit. Please try again.");}
    finally{setBusy(false);}
  }
  return <form onSubmit={submit} className="space-y-4">
    <div className="rounded-2xl border border-green-100 bg-green-50 p-4 text-center">
      <p className="text-xs font-black uppercase tracking-widest text-forest">Course fee</p><p className="mt-1 text-3xl font-black">₹4,500</p>
      <p className="mt-2 text-sm text-gray-700">Scan this QR with any UPI app</p>
      <img src={qr} alt="UPI QR for Mobile Reel Mastery course fee ₹4500" width="240" height="240" className="mx-auto mt-3 rounded-xl bg-white p-2"/>
      <p className="mt-2 break-all text-sm font-semibold">{UPI_ID}</p>
      <a href={UPI_URI} className="btn mt-3 inline-flex" rel="noreferrer">Pay ₹4,500 by UPI</a>
      <p className="mt-2 text-xs text-gray-600">Please verify recipient and amount in your UPI app before paying.</p>
    </div>
    <label className="block text-sm font-semibold">Full name<input required minLength={2} value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter your full name"/></label>
    <label className="block text-sm font-semibold">Mobile number<input required type="tel" inputMode="tel" pattern="[+]?[0-9]{10,15}" value={phone} onChange={e=>setPhone(e.target.value.replace(/[^0-9+]/g,""))} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="+919876543210"/></label>
    <label className="block text-sm font-semibold">Email (optional)<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="you@example.com"/></label>
    <label className="block text-sm font-semibold">UPI Transaction ID / UTR<input required minLength={6} value={reference} onChange={e=>setReference(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter transaction reference"/></label>
    <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60">{busy?"Submitting...":"Submit payment details"}</button>
    {message&&<p role="status" className={`rounded-xl p-3 text-sm ${success?"bg-green-50 text-green-800":"bg-red-50 text-red-700"}`}>{message}</p>}
  </form>;
}