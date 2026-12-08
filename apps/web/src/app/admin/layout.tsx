import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Staff Admin Workspace",
    template: "%s | SAM KN Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#F2F5F9] text-[#202A36]">{children}</div>;
}
