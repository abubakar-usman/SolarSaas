// ============================================================
// FILE 22 — app/register/page.tsx
// Place at: app/register/page.tsx
// Create folder: app/register/
// ============================================================

"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sun,
  Loader2,
  CheckCircle2,
  Zap,
  Shield,
  Users,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

const BENEFITS = [
  { icon: CheckCircle2, text: "Free to get started — no credit card required" },
  { icon: Zap,          text: "Set up your first project in under 5 minutes" },
  { icon: Shield,       text: "Your data is private and encrypted" },
  { icon: Users,        text: "Invite your whole team — engineers, admins, viewers" },
  { icon: TrendingUp,   text: "Track every project from survey to net metering" },
];

export default function RegisterPage() {
  const { status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  async function handleGoogleRegister() {
    setIsLoading(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  }

  return (
    <div className="flex min-h-screen">
      {/* ── Left: Form ── */}
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-white px-6 py-12">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Logo */}
          <div className="mb-8 flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700">
              <Sun className="h-5 w-5 text-amber-300" />
            </div>
            <span className="text-xl font-bold text-emerald-900">SolarPro Pakistan</span>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-emerald-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Join 500+ solar installers already using SolarPro
            </p>
          </div>

          {/* Google Register */}
          <Button
            onClick={handleGoogleRegister}
            disabled={isLoading}
            className="w-full h-12 bg-white border-2 border-emerald-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 shadow-sm font-medium text-base"
            variant="outline"
          >
            {isLoading ? (
              <Loader2 className="mr-3 h-5 w-5 animate-spin text-emerald-600" />
            ) : (
              <GoogleIcon />
            )}
            <span className="ml-3">
              {isLoading ? "Creating account..." : "Sign up with Google"}
            </span>
          </Button>

          {/* Benefits */}
          <div className="mt-8 space-y-3">
            {BENEFITS.map((b, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 animate-fade-in-up delay-${(i + 2) * 100}`}
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <b.icon className="h-3.5 w-3.5 text-emerald-700" />
                </div>
                <p className="text-sm text-slate-600">{b.text}</p>
              </div>
            ))}
          </div>

          {/* Terms */}
          <p className="mt-6 text-center text-xs text-slate-400 leading-relaxed">
            By signing up you agree to our{" "}
            <Link href="#" className="text-emerald-600 hover:underline">Terms of Service</Link>
            {" "}and{" "}
            <Link href="#" className="text-emerald-600 hover:underline">Privacy Policy</Link>.
          </p>

          {/* Login link */}
          <p className="mt-4 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-emerald-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right: Branding ── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-600/30 animate-spin-slow" />
          <div className="absolute -left-16 bottom-20 h-60 w-60 rounded-full bg-emerald-500/20 animate-spin-slow" style={{ animationDirection: "reverse" }} />
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        <div className="relative animate-fade-in-up">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/20">
            <Sun className="h-9 w-9 text-amber-300 animate-float" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Start managing
            <br />
            <span className="text-amber-300">solar projects</span>
            <br />
            the smart way
          </h2>
          <p className="text-emerald-200 text-lg">
            Everything you need to run a professional solar installation business in Pakistan.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { value: "500+", label: "Installers" },
              { value: "2,000+", label: "Projects Done" },
              { value: "50 MW+", label: "Installed" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 border border-white/10 p-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-emerald-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
