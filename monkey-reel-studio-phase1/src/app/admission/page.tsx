import Link from "next/link";
import { AdmissionForm } from "@/components/admission-form";

export default function AdmissionPage() {
  return <main className="container py-10">
    <Link href="/" className="text-sm font-bold text-forest">← Back to home</Link>
    <div className="mx-auto mt-8 max-w-2xl">
      <p className="text-xs font-black uppercase tracking-widest text-forest">Course registration</p>
      <h1 className="mt-2 text-4xl font-black">Book your seat</h1>
      <p className="mt-3 text-gray-600">Mobile Reel Mastery — course fee ₹4,500. Each batch has a maximum of 10 seats.</p>
      <div className="card mt-7"><AdmissionForm/></div>
      <p className="mt-4 text-xs leading-5 text-gray-500">After submitting your UPI transaction reference, our team will verify the payment manually. Your seat is confirmed only after successful verification and batch availability confirmation. Do not submit a payment reference without completing the payment.</p>
    </div>
  </main>;
}
