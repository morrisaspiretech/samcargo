import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Information",
  description: "Cookie and session storage information for SAM KN CARGO.",
};

export default function CookiesPage() {
  return (
    <div className="py-12 sm:py-16">
      <article className="container-samkn max-w-3xl space-y-6 text-sm leading-relaxed text-[#202A36]">
        <header className="border-b border-[#D8E0EB] pb-5">
          <h1 className="text-3xl font-bold text-[#0B2348]">Cookie Information</h1>
        </header>
        <p>
          The public SAM KN CARGO website uses only strictly necessary technical functionality for
          reliable form submission and security. Staff administrative logins use an{" "}
          <code>HttpOnly</code> session cookie (`samkn_session`) solely for authenticated workspace
          access.
        </p>
        <p>
          If optional analytics cookies are enabled after management privacy review, this notice
          will be updated with full opt-in/opt-out controls.
        </p>
      </article>
    </div>
  );
}
