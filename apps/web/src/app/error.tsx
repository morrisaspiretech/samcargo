"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-samkn py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#B42318]">
        Temporary Display Error
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#0B2348]">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-md text-base text-[#4E5968]">
        Please retry loading this page or return to the homepage. If you need urgent assistance,
        call 0797577032.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-md bg-[#F2A900] px-5 py-2.5 text-sm font-semibold text-[#0B2348]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-md border border-[#D8E0EB] px-5 py-2.5 text-sm font-semibold text-[#0B2348]"
        >
          Go to Homepage
        </Link>
      </div>
    </section>
  );
}
