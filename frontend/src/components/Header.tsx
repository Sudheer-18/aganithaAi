import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-lg text-white">P</span>
          <span>PasteShare</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-slate-600">
          <Link href="/" className="hover:text-slate-950">Create Paste</Link>
        </nav>
      </div>
    </header>
  );
}
