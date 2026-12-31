import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const ADMIN_EMAILS = new Set([
  "gulmoharphotography@gmail.com",
  "ronakjayani302@gmail.com",
]);

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const { email, setupCode, password } = await req.json();
    const targetEmail = String(email || "").trim().toLowerCase();
    if (!ADMIN_EMAILS.has(targetEmail)) {
      return NextResponse.json({ error: "This account is not authorized." }, { status: 403 });
    }
    if (!process.env.ADMIN_SETUP_CODE || setupCode !== process.env.ADMIN_SETUP_CODE) {
      return NextResponse.json({ error: "Invalid setup code." }, { status: 403 });
    }
    if (typeof password !== "string" || password.length < 12) {
      return NextResponse.json({ error: "Password must be at least 12 characters." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !serviceKey) {
      return NextResponse.json({ error: "Admin password setup is not configured on the server." }, { status: 503 });
    }

    const admin = createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error: listError } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (listError) throw listError;
    const user = data.users.find((entry) => entry.email?.toLowerCase() === targetEmail);
    if (!user) {
      return NextResponse.json({ error: "Admin account was not found. Contact the site owner." }, { status: 404 });
    }

    const { error } = await admin.auth.admin.updateUserById(user.id, { password });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown server error";
    console.error("Admin password setup error:", detail);
    return NextResponse.json({ error: "Server error: " + detail }, { status: 500 });
  }
}
