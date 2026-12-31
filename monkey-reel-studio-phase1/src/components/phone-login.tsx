"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function PhoneLogin() {
  const [phone,setPhone]=useState("+91");
  const [otp,setOtp]=useState("");
  const [sent,setSent]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");

  async function sendOtp(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase=createClient();
      const {error}=await supabase.auth.signInWithOtp({phone:phone.replace(/\s/g,"")});
      if(error) throw error;
      setSent(true); setMessage("OTP sent. Check your SMS.");
    } catch(err) { setMessage(err instanceof Error ? err.message : "Unable to send OTP."); }
    finally { setBusy(false); }
  }
  async function verify(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase=createClient();
      const {error}=await supabase.auth.verifyOtp({phone:phone.replace(/\s/g,""),token:otp,type:"sms"});
      if(error) throw error;
      window.location.href="/dashboard";
    } catch(err) { setMessage(err instanceof Error ? err.message : "OTP verification failed."); }
    finally { setBusy(false); }
  }
  return <div>
    {!sent ? <form onSubmit={sendOtp} className="space-y-4"><label className="block text-sm font-semibold">Mobile number<input required value={phone} onChange={e=>setPhone(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="+91XXXXXXXXXX"/></label><button className="btn w-full" disabled={busy}>{busy?"Sending...":"Send OTP"}</button></form>
    : <form onSubmit={verify} className="space-y-4"><label className="block text-sm font-semibold">Enter OTP<input required inputMode="numeric" value={otp} onChange={e=>setOtp(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="6-digit OTP"/></label><button className="btn w-full" disabled={busy}>{busy?"Verifying...":"Verify & Login"}</button></form>}
    {message && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-forest">{message}</p>}
  </div>;
}
