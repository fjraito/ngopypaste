// components/Ebook.tsx
import Image from "next/image";

const bullets = [
  "Belajar kerangka copy yang dipakai copywriter profesional",
  "Contoh-contoh yang bisa langsung ditiru",
  "Step by step jelas tanpa istilah ribet",
  "Jadi pondasi awal bangun karir sebagai copywriter",
];

export default function Ebook() {
  return (
    <section id="ebook" aria-labelledby="ebook-title"
      className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
      {/* grid samar + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-25" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(40% 40% at 50% 50%, rgba(56,189,248,.15) 0%, rgba(56,189,248,0) 70%)",
        }}
      />

      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* MOCKUP BESAR (kiri) */}
        <div className="relative mx-auto w-full max-w-md">
          {/* border gradient */}
          <div className="relative rounded-3xl bg-gradient-to-br from-teal-400/40 via-cyan-400/25 to-transparent p-[2px] ring-1 ring-white/10">
            <div className="relative overflow-hidden rounded-[22px] bg-[#0D1B2A] ring-1 ring-white/10">
              {/* dekor halaman */}
              <div className="absolute inset-y-0 left-0 w-1.5 bg-white/6" />
              <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_30%_20%,rgba(56,189,248,.08)_0%,transparent_60%)]" />
              {/* cover image */}
              <Image
                src="/ebook-cover.webp"
                alt="Cover ebook Ngopypaste"
                width={880}
                height={1173}
                className="block h-auto w-full object-cover"
                priority={false}
              />
              {/* label kecil */}
              <div className="absolute bottom-3 right-3 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                PDF • Akses seumur hidup
              </div>
            </div>
          </div>
          {/* bayangan */}
          <div className="mx-auto mt-6 h-4 w-3/4 rounded-full bg-black/40 blur-xl" />
        </div>

        {/* KONTEN (kanan) */}
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-xl bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30">
            Ebook Ngopypaste
          </span>

          <h2 id="ebook-title"
              className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Stop Bingung Karena Semuanya Sudah Dirangkum di Ebook Ini
          </h2>

          <p className="mt-4 max-w-xl text-zinc-300">
            Bukan kumpulan teori yang bikin tambah pusing. Ebook ini dirancang
            biar kamu bisa langsung praktek nulis copy yang kepake buat jualan
            dan kerja remote.
          </p>

          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-zinc-200">
                {/* icon check */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="mt-1 h-5 w-5 flex-none"
                >
                  <path
                    d="M7.5 13.5 3.75 9.75l-1.5 1.5L7.5 16.5l10.5-10.5-1.5-1.5L7.5 13.5Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          {/* HARGA + CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">Rp 99.000</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300">
                Untuk 100 Pembeli Pertama
              </span>
            </div>

            <div className="ml-0 flex gap-3 md:ml-4">
              <a
                href="#checkout"
                className="group inline-flex items-center rounded-full bg-teal-500 px-6 py-3 font-semibold text-white ring-1 ring-white/10 transition hover:bg-teal-400"
              >
                Ambil Promonya
              </a>
              <a
                href="#sampel"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 font-semibold text-neutral-900 hover:bg-neutral-100"
              >
                Lihat Sampel Isi
              </a>
            </div>
          </div>

          {/* micro trust */}
          <p className="mt-4 text-xs text-zinc-400">
            Akses instan setelah pembayaran • Update gratis jika ada revisi materi
          </p>
        </div>
      </div>
    </section>
  );
}
