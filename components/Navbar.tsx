import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          Travel <span className="text-amber-400">Unbounded</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-white transition hover:text-amber-400"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-slate-300 transition hover:text-amber-400"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            Plan Your Trip
          </Link>
        </div>

        <Link
          href="/contact"
          className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 md:hidden"
        >
          Enquire
        </Link>
      </nav>
    </header>
  );
}