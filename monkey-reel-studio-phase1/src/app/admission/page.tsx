import Link from "next/link";
import { AdmissionForm } from "@/components/admission-form";

export default function AdmissionPage() {
  return <main className="container py-10">
    <Link href="/" className="text-sm font-bold text-forest">← Back to home</Link>
    <div className="mx-auto mt-8 max-w-2xl">
      <p className="text-xs font-black uppercase tracking-widest text-forest">Course registration</p>
      <h1 className="mt-2 text-4xl font-black">Book your seat</h1>
      <p className="mt-3 text-gray-600">Submit your details to request admission to Mobile Reel Mastery.</p>
      <div className="card mt-7"><AdmissionForm/></div>
      <p className="mt-4 text-xs leading-5 text-gray-500">Phase 1 note: this form records an admission enquiry only. A seat is not confirmed and no payment is collected until the payment gateway and server-side booking workflow are configured.</p>
    </div>
  </main>;
}
