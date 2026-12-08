import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-samkn py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-[#F2A900]">
        Page Not Found (404)
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[#0B2348] sm:text-4xl">
        We could not find that page
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base text-[#4E5968]">
        The page may have moved or is not currently active. You can explore our services, read
        clearance guides, or request a quotation directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0B2348] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go to Homepage
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D8E0EB] px-5 py-2.5 text-sm font-semibold text-[#0B2348]"
        >
          View Services
        </Link>
        <Link
          href="/quote"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F2A900] px-5 py-2.5 text-sm font-semibold text-[#0B2348]"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
