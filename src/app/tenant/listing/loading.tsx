export default function ListingLoading() {
  return (
    <main className="mt-0 flex h-full w-full flex-col px-2 py-2 lg:mt-8 lg:px-4 lg:py-6">
      {/* Gallery Skeleton */}
      <div className="mt-4 w-full lg:mt-0">
        <div className="flex w-full flex-col gap-2 overflow-hidden rounded-xl lg:h-[550px] lg:flex-row">
          <div className="relative aspect-[4/3] w-full animate-pulse overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800 lg:aspect-auto lg:w-3/4">
            <div className="absolute left-3 top-3 size-12 rounded-full bg-slate-400/50 dark:bg-slate-600/70" />
            <div className="absolute bottom-3 left-3 flex gap-2">
              <div className="h-8 w-24 rounded-md bg-slate-400/50 dark:bg-slate-600/70" />
              <div className="h-8 w-24 rounded-md bg-slate-400/50 dark:bg-slate-600/70" />
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 lg:w-1/4">
            <div className="aspect-[16/9] w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 lg:aspect-auto lg:min-h-0 lg:flex-1" />
            <div className="grid aspect-square w-full grid-cols-2 gap-2 lg:aspect-auto lg:min-h-0 lg:flex-1">
              <div className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile listing header */}
      <div className="mt-4 w-full lg:hidden">
        <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 px-2">
          <div className="col-span-2 h-7 w-4/5 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="col-start-1 row-start-2 mt-1 h-5 w-2/3 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="col-start-2 row-start-2 mt-1 flex flex-col items-end gap-2">
            <div className="h-7 w-28 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-32 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </div>

      {/* Mobile listing details */}
      <div className="mt-4 flex w-full flex-col gap-6 lg:hidden">
        <section className="flex flex-col gap-2 pl-2">
          <div className="h-7 w-56 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-3/4 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          </div>
        </section>

        <section className="flex flex-col gap-3 pl-2">
          <div className="h-7 w-32 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="size-5 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-28 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </section>

        <section className="w-full rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <div className="h-7 w-40 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 flex items-center gap-3">
            <div className="size-12 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-2">
              <div className="h-4 w-32 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-24 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
          <div className="mt-5 h-12 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-4 w-20 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-24 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 h-11 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
        </section>

        <section className="flex flex-col gap-2 pl-2">
          <div className="h-7 w-28 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="h-64 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
        </section>

        <section className="flex flex-col gap-2 pl-2">
          <div className="h-7 w-48 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="h-40 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
        </section>
      </div>

      {/* Desktop listing information skeleton */}
      <div className="mt-8 hidden space-y-4 lg:block">
        <div className="h-7 w-2/3 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="h-5 w-1/3 animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="h-20 w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-800" />
      </div>
    </main>
  );
}