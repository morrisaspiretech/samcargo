"use client";

import React from "react";

export default function GlobalRootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#F2F5F9] p-6 text-[#202A36]">
        <div className="max-w-md rounded-2xl border border-[#D8E0EB] bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-[#0B2348]">Temporary Display Error</h1>
          <p className="mt-2 text-sm text-[#4E5968]">
            Please retry loading this page. For immediate assistance, call 0797577032.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348]"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
