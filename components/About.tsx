import Image from "next/image";

export default function About() {
  return (
    <section id="tentang" aria-labelledby="about-title"
      className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
      {/* grid samar belakang */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-30" />
      {/* glow halus */}
      <div
        className="pointer-events-none absolute -top-32 right-1/3 -z-10 h-80 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(40% 40% at 50% 50%, rgba(56,189,248,.15) 0%, rgba(56,189,248,0) 70%)",
        }}
      />

      <div className="grid items-start gap-10 md:grid-cols-2">
        {/* FOTO */}
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-teal-500/15 via-cyan-400/10 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_30px_90px_rgba(0,0,0,.35)]">
            <Image
              src="/fajar.jpg"
              alt="Fajar Febriansyah — Founder Ngopypaste"
              width={880}
              height={880}
              className="h-auto w-full object-cover"
              sizes="(min-width: 768px) 520px, 100vw"
              priority={false}
            />
          </div>
        </div>

        {/* TEKS */}
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-xl bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30">
            About
          </span>

          <h2 id="about-title" className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Tentang Ngopypaste
          </h2>

          <div className="mt-5 space-y-4 text-zinc-300 leading-relaxed">
            <p>
              Ngopypaste adalah ruang belajar copywriting yang didirikan oleh
              Fajar Febriansyah. Ia adalah lulusan Computer Science yang
              kemudian memutuskan untuk berkarier di bidang copywriting.
            </p>
            <p>
              Selama lebih dari 3 tahun bekerja secara remote di perusahaan
              Singapura, ia telah terlibat dalam berbagai proyek bersama founder
              dan brand dari beragam industri. Dari pengalaman itu, lahirlah
              Ngopypaste sebagai media untuk membagikan cara belajar copywriting
              yang praktis, terarah, dan relevan dengan kebutuhan hari ini.
            </p>
            <p>
              Ngopypaste dirancang untuk siapa saja yang ingin memulai atau
              mengembangkan kemampuan menulis copy, baik untuk jualan, kerja
              remote, maupun membangun karir sebagai copywriter profesional.
            </p>
          </div>

          {/* optional: chips poin singkat */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">3+ tahun kerja remote</span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">Proyek lintas industri</span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">Praktik, bukan teori</span>
          </div>
        </div>
      </div>
    </section>
  );
}
