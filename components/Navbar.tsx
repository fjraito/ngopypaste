// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[color:var(--background)]/70 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Brand */}
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Ngopypaste
        </Link>

        {/* Menu */}
        <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a href="#ebook" className="hover:text-white">Ebook</a>
          <a href="#kelas" className="hover:text-white">Private Class</a>
          <a href="#fitur" className="hover:text-white">Fitur</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm text-zinc-300 hover:text-white sm:block">
            Login
          </Link>
          <a
            href="#kelas"
            className="rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-400"
          >
            Gabung
          </a>
        </div>
      </nav>
    </header>
  );
}
