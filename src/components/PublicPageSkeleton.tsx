function Bone({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-lg bg-slate-200/80 ${className}`} />;
}

export default function PublicPageSkeleton() {
  return (
    <div className="bg-slate-50" aria-busy="true" aria-live="polite">
      <section className="bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <Bone className="h-6 w-56 rounded-full bg-white/10" />
            <Bone className="h-12 w-full max-w-xl bg-white/10" />
            <Bone className="h-12 w-4/5 max-w-lg bg-white/10" />
            <Bone className="h-20 w-full max-w-xl bg-white/10" />
            <div className="flex gap-3 pt-2">
              <Bone className="h-12 w-40 rounded-xl bg-white/10" />
              <Bone className="h-12 w-36 rounded-xl bg-white/10" />
            </div>
          </div>
          <Bone className="h-72 sm:h-96 w-full rounded-3xl bg-white/10" />
        </div>
        <div className="border-t border-white/10 bg-slate-900/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Bone className="h-10 bg-white/10" />
            <Bone className="h-10 bg-white/10" />
            <Bone className="h-10 bg-white/10" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center space-y-3 mb-12">
          <Bone className="h-4 w-36 mx-auto" />
          <Bone className="h-9 w-72 max-w-full mx-auto" />
          <Bone className="h-5 w-full max-w-2xl mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <Bone className="h-12 w-12 rounded-xl" />
              <Bone className="h-5 w-3/4" />
              <Bone className="h-4 w-full" />
              <Bone className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </section>

      <span className="sr-only">Loading content</span>
    </div>
  );
}
