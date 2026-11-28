import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const error = req.nextUrl.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(new URL("/login?error=google_auth_failed", req.url));
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(new URL("/login?error=google_not_configured", req.url));
  }

  try {
    const redirectUri = `${req.nextUrl.origin}/api/auth/google/callback`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(new URL("/login?error=google_token_failed", req.url));
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      return NextResponse.redirect(new URL("/login?error=google_token_missing", req.url));
    }

    const userRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(new URL("/login?error=google_userinfo_failed", req.url));
    }

    const profile = (await userRes.json()) as {
      id: string;
      email: string;
      name?: string;
    };

    const isAdmin = profile.email.toLowerCase() === "admin@krighub.in";
    const usernameBase = profile.email.split("@")[0].replace(/[^a-zA-Z0-9_-]/g, "");

    await setSessionCookie({
      userId: `google-${profile.id}`,
      email: profile.email,
      role: isAdmin ? "ADMIN" : "CREATOR",
      username: usernameBase || "creator",
      displayName: profile.name || usernameBase || "Creator",
    });

    return NextResponse.redirect(new URL(isAdmin ? "/admin" : "/dashboard", req.url));
  } catch {
    return NextResponse.redirect(new URL("/login?error=google_auth_error", req.url));
  }
}
