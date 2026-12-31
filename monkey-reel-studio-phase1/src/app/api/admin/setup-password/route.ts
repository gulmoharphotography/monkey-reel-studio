import { NextRequest, NextResponse } from "next/server";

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

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !secretKey) {
      return NextResponse.json({ error: "Server configuration missing: Supabase URL or server secret key." }, { status: 503 });
    }

    // Supabase's new sb_secret_ keys must be sent as apikey only.
    // Do not send Authorization: Bearer with the secret key; it is not a JWT.
    const headers = { apikey: secretKey, "Content-Type": "application/json" };
    const listResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users?page=1&per_page=1000`, {
      method: "GET",
      headers,
      cache: "no-store",
    });
    if (!listResponse.ok) {
      const detail = await listResponse.text();
      console.error("Supabase admin list users failed:", listResponse.status, detail.slice(0, 300));
      return NextResponse.json({ error: `Supabase admin API rejected the server key (HTTP ${listResponse.status}). Check Vercel SUPABASE_SECRET_KEY.` }, { status: 502 });
    }

    const payload = await listResponse.json();
    const users = Array.isArray(payload) ? payload : payload.users || [];
    const user = users.find((entry: { email?: string }) => entry.email?.toLowerCase() === targetEmail);
    if (!user) {
      return NextResponse.json({ error: "Admin account was not found. Contact the site owner." }, { status: 404 });
    }

    const updateResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users/${user.id}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ password }),
      cache: "no-store",
    });
    if (!updateResponse.ok) {
      const detail = await updateResponse.text();
      console.error("Supabase admin password update failed:", updateResponse.status, detail.slice(0, 300));
      return NextResponse.json({ error: `Supabase could not update the password (HTTP ${updateResponse.status}). Check server API key permissions.` }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown server error";
    console.error("Admin password setup error:", detail);
    return NextResponse.json({ error: "Server error: " + detail }, { status: 500 });
  }
}
