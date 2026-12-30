"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@webteamservices.example");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-hero-cinema text-white flex flex-col justify-between p-6 sm:p-12">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] hover:text-[#FF7020]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Website</span>
        </Link>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7020]">
          WEBTEAMSERVICES Admin
        </span>
      </div>

      <div className="mx-auto w-full max-w-md rounded-3xl border border-white/12 bg-[#111111]/90 backdrop-blur-xl p-8 sm:p-10 space-y-8 shadow-2xl">
        <div className="space-y-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-card text-white shadow-[0_12px_28px_rgba(255,81,0,0.45)]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-white pt-2">
            Admin Console
          </h1>
          <p className="text-xs leading-relaxed text-[#A1A1A1]">
            Manage enquiries, export leads, edit services, portfolio projects,
            blog posts, testimonials, SEO metadata, and company info.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <label className="block space-y-2">
            <span className="text-xs font-medium text-[#A1A1A1]">
              Admin Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FF5100] focus:outline-none"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-medium text-[#A1A1A1]">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-2xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FF5100] focus:outline-none"
            />
          </label>

          {error ? (
            <p className="rounded-xl border border-red-400/30 bg-red-500/15 px-3 py-2 text-xs text-red-200">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5100] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF7020] disabled:opacity-50"
          >
            <span>{loading ? "Signing In..." : "Sign In"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <div className="border-t border-white/10 pt-4 text-[11px] text-[#A1A1A1] leading-relaxed">
          Configure <code className="text-white">ADMIN_EMAIL</code>,{" "}
          <code className="text-white">ADMIN_PASSWORD</code>, and{" "}
          <code className="text-white">JWT_SECRET</code> in{" "}
          <code className="text-white">.env.local</code> before production
          deployment.
        </div>
      </div>

      <div className="text-center text-xs text-[#A1A1A1]">
        Protected by HTTP-only signed JWT sessions.
      </div>
    </div>
  );
}
