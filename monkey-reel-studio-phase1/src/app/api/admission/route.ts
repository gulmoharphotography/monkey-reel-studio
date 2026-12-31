import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").replace(/\D/g, "");
    const email = String(body.email ?? "").trim().toLowerCase();
    const paymentReference = String(body.payment_reference ?? "").trim();

    if (name.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    if (!/^\d{10,15}$/.test(phone)) return NextResponse.json({ error: "Invalid mobile number." }, { status: 400 });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    if (paymentReference.length < 6) return NextResponse.json({ error: "Please enter your UPI transaction ID / UTR." }, { status: 400 });

    const supabase = await createClient();
    const { error } = await supabase.from("admission_enquiries").insert({
      full_name: name,
      phone,
      email: email || null,
      payment_reference: paymentReference,
      payment_status: "submitted",
    });

    if (error) {
      console.error("SUPABASE ADMISSION INSERT ERROR:", error);
      return NextResponse.json({ error: "Unable to save payment details. Please try again." }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Payment reference submitted for verification." }, { status: 201 });
  } catch (error) {
    console.error("ADMISSION API ERROR:", error);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
