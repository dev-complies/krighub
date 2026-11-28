"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";

interface AnimatedAuthCardProps {
  initialMode?: "login" | "register";
}

export function AnimatedAuthCard({
  initialMode = "login",
}: AnimatedAuthCardProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isRegister, setIsRegister] = useState(initialMode === "register");
  const [loading, setLoading] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Invalid credentials", "error");
        return;
      }
      toast("Welcome back to Krighub", "success");
      router.push(data.redirectTo || "/dashboard");
    } catch {
      toast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: regName,
          email: regEmail,
          password: regPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Could not create account", "error");
        return;
      }
      toast("Account created! Let's set up your profile.", "success");
      router.push(data.redirectTo || "/onboarding");
    } catch {
      toast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(demoEmail: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: "demo-password" }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(data.redirectTo || "/dashboard");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F7F4] px-4 py-10">
      <Link
        href="/"
        className="mb-7 flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-[#181818]"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#181818] text-xs font-bold text-[#F8F7F4]">
          K
        </span>
        KRIGHUB
      </Link>

      <div className="krighub-shell">
        <main className={`krighub-auth-card ${isRegister ? "active" : ""}`}>
          <div className="krighub-curtain-1" aria-hidden="true" />
          <div className="krighub-curtain-2" aria-hidden="true" />

          {/* Sign In Form */}
          <section
            className="krighub-form-box login"
            aria-label="Sign in"
            aria-hidden={isRegister}
          >
            <h1 className="krighub-form-title">Sign In</h1>
            <form onSubmit={handleLogin} className="w-full">
              <div className="krighub-input-box">
                <input
                  type="email"
                  id="loginEmail"
                  placeholder=" "
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
                <label htmlFor="loginEmail">Email address</label>
              </div>
              <div className="krighub-input-box">
                <input
                  type="password"
                  id="loginPassword"
                  placeholder=" "
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
                <label htmlFor="loginPassword">Password</label>
              </div>
              <div className="mt-2.5 flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-[11px] font-medium text-[#C66A43] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="krighub-btn-submit"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
              <a
                href="/api/auth/google"
                className="mt-2.5 flex h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#E5E3DD] bg-white text-[13px] font-medium text-[#181818] transition hover:bg-[#F8F7F4]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Continue with Google
              </a>
              <p className="krighub-switch-row">
                Don&apos;t have an account?
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  className="krighub-switch-btn"
                >
                  Sign Up
                </button>
              </p>
            </form>
          </section>

          {/* Sign In Side Info */}
          <aside
            className="krighub-info-content login"
            aria-hidden={isRegister}
          >
            <h2 className="krighub-accent-heading">
              Welcome
              <br />
              <em>Back!</em>
            </h2>
            <p className="krighub-info-copy">
              Sign in to manage your Krighub portfolio, projects, and cloud
              storage.
            </p>
          </aside>

          {/* Register Form */}
          <section
            className="krighub-form-box register"
            aria-label="Create account"
            aria-hidden={!isRegister}
          >
            <h1 className="krighub-form-title">Create Account</h1>
            <form onSubmit={handleRegister} className="w-full">
              <div className="krighub-input-box">
                <input
                  type="text"
                  id="regName"
                  placeholder=" "
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                />
                <label htmlFor="regName">Full name</label>
              </div>
              <div className="krighub-input-box">
                <input
                  type="email"
                  id="regEmail"
                  placeholder=" "
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />
                <label htmlFor="regEmail">Email address</label>
              </div>
              <div className="krighub-input-box">
                <input
                  type="password"
                  id="regPassword"
                  placeholder=" "
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
                <label htmlFor="regPassword">Password</label>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="krighub-btn-submit"
              >
                {loading ? "Creating..." : "Get Started"}
              </button>
              <a
                href="/api/auth/google"
                className="mt-2.5 flex h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#E5E3DD] bg-white text-[13px] font-medium text-[#181818] transition hover:bg-[#F8F7F4]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Continue with Google
              </a>
              <p className="krighub-switch-row">
                Already have an account?
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  className="krighub-switch-btn"
                >
                  Sign In
                </button>
              </p>
            </form>
          </section>

          {/* Register Side Info */}
          <aside
            className="krighub-info-content register"
            aria-hidden={!isRegister}
          >
            <h2 className="krighub-accent-heading">
              Your Art.
              <br />
              <em>Your Space.</em>
            </h2>
            <p className="krighub-info-copy">
              Create your Krighub portfolio in minutes and share your work with
              the world.
            </p>
          </aside>
        </main>
      </div>

      {/* Quick Demo Access */}
      <div className="mt-6 flex items-center gap-3 text-xs text-[#747474]">
        <span>Quick Demo:</span>
        <button
          type="button"
          onClick={() => handleDemoLogin("rahul@rahulfilms.in")}
          className="font-medium text-[#181818] underline hover:text-[#C66A43] cursor-pointer"
        >
          Creator Dashboard
        </button>
        <span>·</span>
        <button
          type="button"
          onClick={() => handleDemoLogin("admin@krighub.in")}
          className="font-medium text-[#181818] underline hover:text-[#C66A43] cursor-pointer"
        >
          Admin Panel
        </button>
      </div>

      <style jsx>{`
        .krighub-shell {
          width: 100%;
          max-width: 780px;
          padding: 1.5px;
          border-radius: 22px;
          background: linear-gradient(
            135deg,
            rgba(198, 106, 67, 0.35),
            rgba(24, 24, 24, 0.15)
          );
          box-shadow: 0 24px 56px -20px rgba(24, 24, 24, 0.18);
        }
        .krighub-auth-card {
          position: relative;
          width: 100%;
          height: 470px;
          background: #ffffff;
          border-radius: 20.5px;
          overflow: hidden;
          isolation: isolate;
        }
        .krighub-curtain-1,
        .krighub-curtain-2 {
          position: absolute;
          width: 880px;
          pointer-events: none;
        }
        .krighub-curtain-1 {
          right: -10px;
          top: -10px;
          height: 620px;
          background: linear-gradient(135deg, #171717 0%, #242424 65%, #2f2520 100%);
          border-bottom: 1.5px solid #c66a43;
          transform-origin: bottom right;
          transform: rotate(10deg) skewY(40deg);
          transition: transform 0.9s cubic-bezier(0.77, 0, 0.175, 1) 0.3s;
          z-index: 2;
        }
        .krighub-auth-card.active .krighub-curtain-1 {
          transform: rotate(0deg) skewY(0deg);
          transition-delay: 0.1s;
        }
        .krighub-curtain-2 {
          left: 185px;
          top: 100%;
          height: 680px;
          background: #ffffff;
          border-top: 1.5px solid transparent;
          transform-origin: bottom left;
          transform: rotate(0deg) skewY(0deg);
          transition: transform 0.9s cubic-bezier(0.77, 0, 0.175, 1) 0.1s,
            border-color 0.3s ease;
          z-index: 3;
        }
        .krighub-auth-card.active .krighub-curtain-2 {
          border-top-color: #c66a43;
          transform: rotate(-11deg) skewY(-41deg);
          transition-delay: 0.3s;
        }
        .krighub-form-box,
        .krighub-info-content {
          position: absolute;
          top: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: opacity 0.45s ease,
            transform 0.55s cubic-bezier(0.77, 0, 0.175, 1);
        }
        .krighub-form-box {
          width: 50%;
          z-index: 5;
        }
        .krighub-form-box.login {
          left: 0;
          padding: 0 48px 0 42px;
          transition-delay: 0.35s;
        }
        .krighub-auth-card.active .krighub-form-box.login {
          opacity: 0;
          transform: translateX(-32px);
          pointer-events: none;
          transition-delay: 0s;
        }
        .krighub-form-box.register {
          right: 0;
          padding: 0 42px 0 48px;
          opacity: 0;
          transform: translateX(32px);
          pointer-events: none;
        }
        .krighub-auth-card.active .krighub-form-box.register {
          opacity: 1;
          transform: translateX(0);
          pointer-events: auto;
          transition-delay: 0.35s;
        }
        .krighub-form-title {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #181818;
          margin-bottom: 14px;
        }
        .krighub-input-box {
          position: relative;
          height: 48px;
          margin-top: 14px;
        }
        .krighub-input-box input {
          width: 100%;
          height: 100%;
          background: transparent;
          border: none;
          outline: none;
          border-bottom: 1.5px solid #e8e6e1;
          padding: 16px 4px 2px;
          font-size: 14px;
          font-weight: 500;
          color: #181818;
          transition: border-color 0.3s ease;
        }
        .krighub-input-box input:focus,
        .krighub-input-box input:not(:placeholder-shown) {
          border-bottom-color: #c66a43;
        }
        .krighub-input-box label {
          position: absolute;
          top: 56%;
          left: 4px;
          transform: translateY(-50%);
          font-size: 13.5px;
          font-weight: 500;
          color: #747474;
          pointer-events: none;
          transition: top 0.25s ease, font-size 0.25s ease, color 0.25s ease;
        }
        .krighub-input-box input:focus ~ label,
        .krighub-input-box input:not(:placeholder-shown) ~ label {
          top: 4px;
          font-size: 11px;
          font-weight: 600;
          color: #c66a43;
        }
        .krighub-btn-submit {
          width: 100%;
          height: 42px;
          margin-top: 22px;
          border: 1px solid #181818;
          border-radius: 10px;
          background: #181818;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .krighub-btn-submit:hover {
          background: #2e2e2e;
          transform: translateY(-1px);
        }
        .krighub-switch-row {
          margin-top: 14px;
          text-align: center;
          font-size: 12.5px;
          color: #747474;
        }
        .krighub-switch-btn {
          background: none;
          border: none;
          margin-left: 5px;
          font-size: 12.5px;
          font-weight: 700;
          color: #c66a43;
          cursor: pointer;
        }
        .krighub-switch-btn:hover {
          text-decoration: underline;
        }
        .krighub-info-content {
          width: 44%;
          z-index: 4;
          pointer-events: none;
        }
        .krighub-info-content.login {
          right: 0;
          text-align: right;
          align-items: flex-end;
          padding: 0 38px 72px 64px;
          transition-delay: 0.35s;
        }
        .krighub-auth-card.active .krighub-info-content.login {
          opacity: 0;
          transform: translateX(32px);
          transition-delay: 0s;
        }
        .krighub-info-content.register {
          left: 0;
          text-align: left;
          align-items: flex-start;
          padding: 0 64px 72px 38px;
          opacity: 0;
          transform: translateX(-32px);
        }
        .krighub-auth-card.active .krighub-info-content.register {
          opacity: 1;
          transform: translateX(0);
          transition-delay: 0.35s;
        }
        .krighub-accent-heading {
          font-size: 32px;
          font-weight: 700;
          line-height: 1.12;
          color: #f8f7f4;
          margin-bottom: 10px;
        }
        .krighub-accent-heading em {
          font-style: italic;
          color: #c66a43;
        }
        .krighub-info-copy {
          font-size: 13px;
          line-height: 1.6;
          color: rgba(248, 247, 244, 0.78);
          max-width: 220px;
        }
        @media (max-width: 720px) {
          .krighub-auth-card {
            height: auto;
            min-height: 440px;
          }
          .krighub-curtain-1,
          .krighub-curtain-2,
          .krighub-info-content {
            display: none;
          }
          .krighub-form-box {
            width: 100%;
            padding: 36px 26px !important;
            transition-delay: 0s !important;
          }
          .krighub-form-box.login {
            position: relative;
            height: auto;
          }
          .krighub-auth-card.active .krighub-form-box.login,
          .krighub-form-box.register {
            position: absolute;
            inset: 0;
            visibility: hidden;
          }
          .krighub-auth-card.active .krighub-form-box.register {
            position: relative;
            height: auto;
            visibility: visible;
          }
        }
      `}</style>
    </div>
  );
}
