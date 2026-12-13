"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { apiUrl } from "@/lib/api-url";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(apiUrl("/api/v1/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const body = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(body.error ?? "Invalid credentials.");
        return;
      }

      router.replace("/admin");
    } catch {
      setError("Unable to reach authentication server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F2F5F9] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-[#D8E0EB] bg-white p-8 shadow-sm">
        <div className="mb-6">
          <BrandLogo variant="light" />
          <h1 className="mt-5 text-2xl font-bold text-[#0B2348]">Staff Admin Sign In</h1>
          <p className="mt-1 text-sm text-[#4E5968]">
            Restricted workspace for authorised SAM KN CARGO personnel.
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="mb-4 rounded-md border border-[#FECDCA] bg-[#FEF3F2] p-3 text-sm text-[#8A1C13]"
          >
            {error}
          </div>
        ) : null}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-semibold text-[#0B2348]">
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 block w-full rounded-md border border-[#B9C5D6] px-3.5 py-2.5 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#0B2348]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 block w-full rounded-md border border-[#B9C5D6] px-3.5 py-2.5 text-base"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#0B2348] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#071A35] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#D8E0EB] pt-4 text-center">
          <Link href="/" className="text-xs font-medium text-[#4E5968] hover:underline">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
