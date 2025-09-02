// components/CTA.tsx
export default function CTA() {
  return (
    <section id="cta" className="py-20 px-6">
      <div className="mx-auto max-w-6xl">
        {/* gradient border wrapper */}
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-teal-500/60 via-sky-500/40 to-fuchsia-500/40 shadow-[0_20px_80px_-20px_rgba(56,189,248,.45)]">
          {/* card */}
          <div className="rounded-3xl bg-[#0B1724]/90 backdrop-blur ring-1 ring-white/10 px-8 py-12 text-center text-white">
            <h2 className="mx-auto max-w-4xl text-balance text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
              Pilih nonton TikTok sambil rebahan atau{" "}
              <span className="text-teal-300">kerja remote</span> sebagai copywriter sambil rebahan?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-zinc-300">
              Dengan copywriting, kamu bisa jualan lebih lancar, dapetin kerja remote, dan buka jalan karir profesional.
              Ambil keputusan sekarang juga!
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#kelas"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-500 px-8 py-4 text-base font-semibold text-white shadow-[0_12px_40px_rgba(13,148,136,.45)] ring-1 ring-white/10 transition hover:bg-teal-400"
              >
                Daftar Private Class
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="#ebook"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-neutral-900 ring-1 ring-white/10 transition hover:bg-neutral-100"
              >
                Beli Ebook
              </a>
            </div>
          </div>

          {/* subtle glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-12 -z-10 rounded-[28px] blur-3xl"
            style={{
              background:
                "radial-gradient(40% 40% at 50% 50%, rgba(56,189,248,.18) 0%, rgba(56,189,248,0) 70%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
