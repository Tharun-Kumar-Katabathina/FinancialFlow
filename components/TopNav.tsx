import Link from "next/link";

const links = [
  { href: "/", label: "Overview" },
  { href: "/budget", label: "Budget" },
  { href: "/insights", label: "Insights" },
  { href: "/settings", label: "Settings" }
];

export default function TopNav() {
  return (
    <header className="w-full border-b border-white/60 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean text-white shadow-soft">
            FP
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate">
              FinPath
            </p>
            <p className="text-xs text-slate/70">
              Personal finance navigator
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button className="rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
          Start check-in
        </button>
      </div>
      <nav className="flex gap-4 border-t border-white/60 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate md:hidden">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-slate">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
