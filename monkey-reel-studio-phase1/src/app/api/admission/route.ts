
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").replace(/\D/g, "");
    const email = String(body.email ?? "").trim().toLowerCase();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!/^\d{10,15}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { error } = await supabase
      .from("admission_enquiries")
      .insert({
        full_name: name,
        phone: phone,
        email: email || null,
      });

    if (error) {
      console.error("ADMISSION DATABASE ERROR:", error);

      return NextResponse.json(
        { error: "Unable to save admission enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Admission enquiry submitted successfully!" },
      { status: 201 }
    );

  } catch (error) {
    console.error("ADMISSION API ERROR:", error);

    return NextResponse.json(
      { error: "Admission service error." },
      { status: 500 }
    );
  }
}
