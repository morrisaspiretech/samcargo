export default function Loading() {
  return (
    <div className="container-samkn py-16" aria-busy="true" aria-label="Loading page">
      <div className="animate-pulse space-y-8">
        <div className="space-y-3">
          <div className="h-4 w-32 rounded bg-[#E4EAF2]" />
          <div className="h-10 w-3/4 max-w-xl rounded-lg bg-[#D8E0EB]" />
          <div className="h-5 w-2/3 max-w-lg rounded bg-[#E4EAF2]" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="h-44 rounded-xl bg-[#F2F5F9]" />
          <div className="h-44 rounded-xl bg-[#F2F5F9]" />
          <div className="h-44 rounded-xl bg-[#F2F5F9]" />
        </div>
      </div>
    </div>
  );
}
