// components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* GLOW (paling bawah) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 blur-3xl"
        style={{
          background:
            "radial-gradient(40% 40% at 50% 40%, rgba(56,189,248,.18) 0%, rgba(56,189,248,0) 70%)",
        }}
      />

      {/* GRID (di atas glow) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-grid opacity-60 [mask-image:radial-gradient(90%_70%_at_50%_40%,black_70%,transparent_100%)]" />

      {/* KONTEN (paling atas) */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 pb-24 pt-28 text-center text-white sm:pt-36 md:pt-40">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-xl bg-teal-500/10 px-4 py-1.5 text-sm font-semibold text-teal-300 ring-1 ring-teal-400/30">
          Ngopypaste by Fajar Febriansyah
        </div>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
          Belajar Copywriting Dari Nol,<br className="hidden sm:block" />
          Meski Tanpa Pengalaman Menulis Sama Sekali
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-zinc-300 sm:text-lg">
          Ngopypaste ngajarin kamu nulis copy yang bisa dipakai buat jualan, dapetin kerja remote, dan buka peluang karir sebagai copywriter profesional.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#kelas"
            className="group relative inline-flex items-center gap-2 rounded-full bg-teal-500 px-8 py-4 text-base font-semibold text-white shadow-[0_12px_40px_rgba(13,148,136,.45)] ring-1 ring-white/10 transition hover:bg-teal-400"
          >
            Daftar Private Class <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#ebook"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-neutral-900 hover:bg-neutral-100"
          >
            Beli Ebook
          </a>
        </div>
      </div>
    </section>
  );
}
