import { NextResponse } from "next/server";
import { z } from "zod";
import { setSessionCookie } from "@/lib/auth";

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(2),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = signupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all fields with a valid email and password." },
        { status: 400 }
      );
    }

    const { email, fullName } = parsed.data;
    const username = fullName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 16) || "creator";

    await setSessionCookie({
      userId: `user-${Date.now()}`,
      email,
      role: "CREATOR",
      username,
      displayName: fullName,
    });

    return NextResponse.json({
      ok: true,
      redirectTo: "/onboarding",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to create account." },
      { status: 500 }
    );
  }
}
