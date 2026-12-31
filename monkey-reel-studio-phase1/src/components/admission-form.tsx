
"use client";

import { useState } from "react";

export function AdmissionForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setMessage("");
    setSuccess(false);

    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed.");
      }

      setSuccess(true);
      setMessage(
        "Admission enquiry received successfully! Our team will contact you."
      );

      setName("");
      setPhone("");
      setEmail("");

    } catch (err) {
      setSuccess(false);
      setMessage(
        err instanceof Error
          ? err.message
          : "Unable to submit. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">

      <label className="block text-sm font-semibold">
        Full name
        <input
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gray-200 p-3"
          placeholder="Enter your full name"
        />
      </label>

      <label className="block text-sm font-semibold">
        Mobile number
        <input
          required
          type="tel"
          inputMode="tel"
          pattern="[+]?[0-9]{10,15}"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value.replace(/[^0-9+]/g, ""))
          }
          className="mt-2 w-full rounded-xl border border-gray-200 p-3"
          placeholder="+919876543210"
        />
      </label>

      <label className="block text-sm font-semibold">
        Email (optional)
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gray-200 p-3"
          placeholder="you@example.com"
        />
      </label>

      <button
        type="submit"
        disabled={busy}
        className="btn w-full disabled:opacity-60"
      >
        {busy ? "Submitting..." : "Submit admission enquiry"}
      </button>

      {message && (
        <p
          role="status"
          className={`rounded-xl p-3 text-sm ${
            success
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message}
        </p>
      )}

    </form>
  );
}
