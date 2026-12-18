import Link from "next/link";



export default function AdminLayout({ children }) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] bg-slate-50 font-sans text-slate-950 md:grid-cols-[15rem_minmax(0,1fr)] md:grid-rows-1">
      <aside className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-slate-950 px-4 py-3 text-white sm:px-6 md:sticky md:top-0 md:min-h-dvh md:flex-col md:items-start md:justify-start md:gap-6 md:self-start md:py-6">
        <div>
          <span className="block text-lg font-bold tracking-tight">Swift Ride</span>
          <span className="block text-sm text-slate-300">Administration</span>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
        >
          Back to homepage
        </Link>
      </aside>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
