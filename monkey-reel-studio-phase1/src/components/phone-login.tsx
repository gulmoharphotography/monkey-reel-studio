"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const ADMIN_EMAILS = new Set([
  "gulmoharphotography@gmail.com",
  "ronakjayani302@gmail.com",
]);

export function PhoneLogin() {
  const [mode, setMode] = useState<"admin" | "student" | "setup">("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function adminLogin(e: React.FormEvent) {
    e.preventDefault();
    const targetEmail = email.trim().toLowerCase();
    if (!ADMIN_EMAILS.has(targetEmail)) {
      setMessage("This Gmail account is not authorized for admin access.");
      return;
    }
    setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email: targetEmail, password });
      if (error) throw error;
      window.location.href = "/admin";
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Admin login failed. Check your password.");
    } finally { setBusy(false); }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/setup-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), setupCode: otp.trim(), password: newPassword }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Password setup failed.");
      setMessage("Password saved. Please sign in with your new password.");
      setMode("admin"); setPassword(""); setNewPassword(""); setOtp(""); setSent(false);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Password setup failed.");
    } finally { setBusy(false); }
  }

  async function studentLogin(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({ email: email.trim().toLowerCase(), options: { shouldCreateUser: true } });
      if (error) throw error;
      setSent(true);
      setMessage("OTP sent. Check your email inbox and spam folder.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to send OTP.");
    } finally { setBusy(false); }
  }

  async function verifyStudent(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.verifyOtp({ email: email.trim().toLowerCase(), token: otp.trim(), type: "email" });
      if (error) throw error;
      window.location.href = "/dashboard";
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "OTP verification failed.");
    } finally { setBusy(false); }
  }

  function switchMode(next: "admin" | "student" | "setup") {
    setMode(next); setSent(false); setOtp(""); setMessage("");
  }

  return <div className="space-y-4">
    <div className="grid grid-cols-3 gap-2">
      <button type="button" onClick={() => switchMode("admin")} className={`rounded-xl border p-2 text-sm font-bold ${mode === "admin" ? "bg-forest text-white" : ""}`}>Admin</button>
      <button type="button" onClick={() => switchMode("student")} className={`rounded-xl border p-2 text-sm font-bold ${mode === "student" ? "bg-forest text-white" : ""}`}>Student</button>
      <button type="button" onClick={() => switchMode("setup")} className={`rounded-xl border p-2 text-sm font-bold ${mode === "setup" ? "bg-forest text-white" : ""}`}>Set Password</button>
    </div>

    {mode === "admin" && <form onSubmit={adminLogin} className="space-y-4">
      <label className="block text-sm font-semibold">Owner / Manager Gmail
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter your authorized Gmail" autoComplete="username" />
      </label>
      <label className="block text-sm font-semibold">Password
        <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter password" autoComplete="current-password" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Signing in..." : "Admin Login"}</button>
    </form>}

    {mode === "setup" && <form onSubmit={savePassword} className="space-y-4">
      <label className="block text-sm font-semibold">Owner / Manager Gmail
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter authorized Gmail" />
      </label>
      <label className="block text-sm font-semibold">Admin Setup Code (Owner / Manager)
        <input required type="password" value={otp} onChange={e => setOtp(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter setup code" autoComplete="off" />
      </label>
      <label className="block text-sm font-semibold">Create new password
        <input required minLength={12} type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="At least 12 characters" autoComplete="new-password" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Saving..." : "Set Admin Password"}</button>
    </form>}
    {mode === "student" && (!sent ? <form onSubmit={studentLogin} className="space-y-4">
      <label className="block text-sm font-semibold">Student email
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="name@example.com" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Sending..." : "Send Email OTP"}</button>
    </form> : <form onSubmit={verifyStudent} className="space-y-4">
      <label className="block text-sm font-semibold">Enter 6-digit OTP
        <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ""))} className="mt-2 w-full rounded-xl border border-gray-200 p-3" />
      </label>
      <button className="btn w-full" disabled={busy}>{busy ? "Verifying..." : "Verify & Login"}</button>
    </form>)}
    {message && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-forest">{message}</p>}
  </div>;
}
