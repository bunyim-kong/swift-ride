import Link from "next/link";
import type { ReactNode } from "react";

export function PageHeading({ tag, title, description }: { tag: string; title: string; description: string }) {
  return (
    <header className="mb-6">
      <p className="mb-2.5 text-xs font-bold uppercase text-ride-muted">{tag}</p>
      <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-2 text-ride-muted">{description}</p>
    </header>
  );
}

export function PillLink({ href, children, accent = "primary", className = "" }: {
  href: string; children: ReactNode; accent?: "primary" | "secondary" | "lime"; className?: string;
}) {
  const color = {
    primary: "bg-ride-forest text-white hover:bg-ride-forest/90",
    secondary: "bg-ride-soft text-ride-forest hover:bg-ride-light",
    lime: "bg-ride-lime text-ride-forest hover:bg-ride-lime/90",
  };
  return <Link href={href} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2 text-sm font-semibold ${color[accent]} ${className}`}>{children}</Link>;
}

export function Notice({ children, retry, error = false }: { children: ReactNode; retry?: () => void; error?: boolean }) {
  return (
    <div role={error ? "alert" : "status"} className="rounded-[18px] border border-ride-border bg-white p-6 text-ride-muted">
      {children}
      {retry && <button type="button" onClick={retry} className="ml-3 font-semibold text-ride-forest underline underline-offset-4">Try again</button>}
    </div>
  );
}

export function SearchMark() {
  return <span aria-hidden="true" className="relative mr-0.5 inline-block size-[10px] rounded-full border border-current after:absolute after:top-[7px] after:left-[7px] after:h-px after:w-1 after:rotate-45 after:bg-current" />;
}
