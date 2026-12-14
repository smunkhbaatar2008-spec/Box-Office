export default function Loading() {
  return (
    <main className="flex flex-col px-4 sm:px-8 lg:px-20">
      <div className="h-96 w-full animate-pulse rounded-3xl bg-zinc-200 lg:h-124" />

      <div className="mt-8 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-9 w-48 animate-pulse rounded-lg bg-zinc-200" />
          <div className="h-11 w-full animate-pulse rounded-xl bg-zinc-200 sm:max-w-72" />
        </div>

        <div className="flex gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-7 w-20 shrink-0 animate-pulse rounded-full bg-zinc-200" />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-2/3 animate-pulse rounded-xl bg-zinc-200" />
          ))}
        </div>
      </div>
    </main>
  );
}
