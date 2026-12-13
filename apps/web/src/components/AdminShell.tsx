"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  PackageSearch,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { apiUrl } from "@/lib/api-url";

export interface AdminUserInfo {
  id: string;
  email: string;
  displayName: string;
  role: "ADMIN" | "OPERATIONS" | "EDITOR";
}

export function AdminShell({
  children,
}: {
  children: (user: AdminUserInfo) => React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUserInfo | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(apiUrl("/api/v1/auth/me"), { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) {
          router.replace("/admin/login");
          return;
        }
        const data = (await res.json()) as { user: AdminUserInfo };
        if (active) setUser(data.user);
      })
      .catch(() => {
        router.replace("/admin/login");
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await fetch(apiUrl("/api/v1/auth/logout"), { method: "POST", credentials: "include" });
    router.replace("/admin/login");
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-[#4E5968]">
        Verifying staff session...
      </div>
    );
  }

  if (!user) return null;

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/enquiries", label: "Enquiries CRM", icon: ClipboardList },
    { href: "/admin/tracking", label: "Cargo Tracking", icon: PackageSearch },
    { href: "/admin/settings", label: "Site & Verification", icon: Settings },
    ...(user.role === "ADMIN"
      ? [{ href: "/admin/audit", label: "Audit Log", icon: ShieldCheck }]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <aside className="w-full border-b border-[#D8E0EB] bg-[#0B2348] text-white lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-slate-700/70 p-4">
          <Link href="/admin" className="inline-block">
            <BrandLogo variant="dark" />
          </Link>
        </div>

        <div className="p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Staff Workspace
          </p>
          <p className="mt-1 text-sm font-semibold text-white">{user.displayName}</p>
          <p className="text-xs text-[#F2A900]">{user.role}</p>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1 px-3 pb-4">
          {navItems.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F2A900] text-[#0B2348] font-semibold"
                    : "text-slate-200 hover:bg-white/10"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-700/70 p-4 space-y-2">
          <Link
            href="/"
            className="block text-xs text-slate-300 hover:text-white hover:underline"
          >
            ← View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex w-full items-center gap-2 rounded-md border border-slate-600 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8">{children(user)}</main>
    </div>
  );
}
