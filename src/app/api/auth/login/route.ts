import { NextResponse } from "next/server";
import { z } from "zod";
import { setSessionCookie } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password (min 6 chars)." },
        { status: 400 }
      );
    }

    const { email } = parsed.data;
    const isAdmin = email.toLowerCase() === "admin@kalakaar.in";

    await setSessionCookie({
      userId: isAdmin ? "admin-1" : "user-rahul",
      email,
      role: isAdmin ? "ADMIN" : "CREATOR",
      username: isAdmin ? "admin" : "rahulfilms",
      displayName: isAdmin ? "Kalakaar Admin" : "Rahul Deshmukh",
    });

    return NextResponse.json({
      ok: true,
      redirectTo: isAdmin ? "/admin" : "/dashboard",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
