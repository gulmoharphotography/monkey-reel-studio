"use client";

import { useMemo, useState } from "react";

const UPI_ID = "gulmoharphotograpy-1@okhdfc";
const AMOUNT = "4500";

export function AdmissionForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  const upiLink = useMemo(() => {
    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: "Monkey Reel Studio",
      am: AMOUNT,
      cu: "INR",
      tn: "Mobile Reel Mastery Course",
    });
    return `upi://pay?${params.toString()}`;
  }, []);

  const qrImage = useMemo(
    () => `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(upiLink)}`,
    [upiLink]
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    setSuccess(false);
    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          payment_reference: reference.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed.");
      setSuccess(true);
      setMessage("Details received. Your payment will be confirmed after admin verification. Your seat is not confirmed yet.");
      setName("");
      setPhone("");
      setEmail("");
      setReference("");
    } catch (err) {
      setSuccess(false);
      setMessage(err instanceof Error ? err.message : "Unable to submit. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="rounded-2xl border border-green-100 bg-green-50 p-4 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-forest">Course fee</p>
        <p className="mt-1 text-3xl font-black">₹4,500</p>
        <p className="mt-2 text-sm text-gray-700">Scan with any UPI app or tap Pay by UPI.</p>
        <img src={qrImage} alt="UPI QR code for Monkey Reel Studio course fee ₹4,500" width="220" height="220" className="mx-auto mt-3 rounded-xl bg-white p-2" />
        <p className="mt-2 break-all text-sm font-semibold">{UPI_ID}</p>
        <a href={upiLink} className="btn mt-3 inline-flex" target="_blank" rel="noreferrer">Pay ₹4,500 by UPI</a>
        <p className="mt-2 text-xs text-gray-600">Confirm the UPI ID and amount in your payment app before paying.</p>
      </div>

      <label className="block text-sm font-semibold">Full name
        <input required minLength={2} value={name} onChange={e => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter your full name" />
      </label>
      <label className="block text-sm font-semibold">Mobile number
        <input required type="tel" inputMode="tel" pattern="[+]?[0-9]{10,15}" value={phone} onChange={e => setPhone(e.target.value.replace(/[^0-9+]/g, ""))} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="+919876543210" />
      </label>
      <label className="block text-sm font-semibold">Email (optional)
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="you@example.com" />
      </label>
      <label className="block text-sm font-semibold">UPI Transaction ID / UTR
        <input required minLength={6} value={reference} onChange={e => setReference(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 p-3" placeholder="Enter UPI transaction reference" />
      </label>
      <button type="submit" disabled={busy} className="btn w-full disabled:opacity-60">{busy ? "Submitting..." : "Submit payment details"}</button>
      {message && <p role="status" className={`rounded-xl p-3 text-sm ${success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{message}</p>}
    </form>
  );
}
