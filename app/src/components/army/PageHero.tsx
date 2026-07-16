import { type ReactNode } from "react";

/** Shared inner-page header band. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[58vh] flex-col justify-end overflow-hidden border-b border-white/8 pb-14 pt-36">
      <div className="grid-bg radial-fade absolute inset-0 opacity-30" aria-hidden />
      <div className="blob h-72 w-72 bg-signal/12" style={{ top: "10%", right: "5%" }} aria-hidden />
      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
        {eyebrow && (
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tighter md:text-7xl">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-text-dim">{children}</div>}
      </div>
    </section>
  );
}
