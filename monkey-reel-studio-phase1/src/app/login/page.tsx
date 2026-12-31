import Link from "next/link";
import { PhoneLogin } from "@/components/phone-login";

export default function LoginPage() {
  return <main className="container py-10"><Link href="/" className="text-sm font-bold text-forest">← Back to home</Link><div className="mx-auto mt-10 max-w-md"><p className="text-xs font-black uppercase tracking-widest text-forest">Student & Admin portal</p><h1 className="mt-2 text-4xl font-black">Login with email</h1><p className="mt-3 text-gray-600">Enter your email address. We will send a one-time verification code to your inbox.</p><div className="card mt-7"><PhoneLogin/></div><p className="mt-4 text-xs text-gray-500">Admin dashboard access is restricted to the two approved admin email addresses.</p></div></main>;
}
