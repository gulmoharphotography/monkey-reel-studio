"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const ADMIN_EMAILS = ["gulmoharphotography@gmail.com", "ronakjayani302@gmail.com"];

export function PhoneLogin() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isAdminEmail, setIsAdminEmail] = useState(false);

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(normalized)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const admin = ADMIN_EMAILS.includes(normalized);
      const { error } = await supabase.auth.signInWithOtp({
        email: normalized,
        options: { shouldCreateUser: !admin, emailRedirectTo: undefined },
      });
      if (error) throw error;
      setIsAdminEmail(admin);
      setSent(true);
      setMessage("OTP sent. Check your email inbox and spam folder.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to send OTP.");
    } finally { setBusy(false); }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(), token: otp.trim(), type: "email",
      });
      if (error) throw error;
      window.location.href = isAdminEmail ? "/admin" : "/dashboard";
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "OTP verification failed.");
    } finally { setBusy(false); }
  }

  return <div>
    {!sent ? <form onSubmit={sendOtp} className="space-y-4">
      <label className="block text-sm font-semibold">Email address
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="name@example.com" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Sending..." : "Send Email OTP"}</button>
    </form> : <form onSubmit={verify} className="space-y-4">
      <label className="block text-sm font-semibold">Enter 6-digit OTP
        <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\\D/g, ""))} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter code from email" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Verifying..." : "Verify & Login"}</button>
    </form>}
    {message && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-forest">{message}</p>}
  </div>;
}
