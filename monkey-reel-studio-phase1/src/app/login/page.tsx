import Link from "next/link";
import { PhoneLogin } from "@/components/phone-login";

export default function LoginPage() {
  return <main className="container py-10"><Link href="/" className="text-sm font-bold text-forest">← Back to home</Link><div className="mx-auto mt-10 max-w-md"><p className="text-xs font-black uppercase tracking-widest text-forest">Student & Admin portal</p><h1 className="mt-2 text-4xl font-black">Login with mobile</h1><p className="mt-3 text-gray-600">Enter your mobile number and verify the OTP sent by Supabase Auth.</p><div className="card mt-7"><PhoneLogin/></div><p className="mt-4 text-xs text-gray-500">Admin access must be assigned securely in the Supabase profiles table. A phone OTP alone does not grant admin privileges.</p></div></main>;
}
