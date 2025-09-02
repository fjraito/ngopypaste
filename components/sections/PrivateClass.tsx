// components/PrivateClass.tsx
import React from "react";

type CardProps = {
  title: string;
  subtitle?: string;
  price: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  highlight?: boolean; // VIP populer
  note?: string;
};

// GANTI fungsi ini di components/PrivateClass.tsx
function CheckIcon({
  className = "",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      // kunci ukurannya agar tak ketimpa
      className={`h-5 w-5 shrink-0 ${className}`}
      {...props}
    >
      <path
        fill="currentColor"
        d="M7.5 13.5 3.75 9.75l-1.5 1.5L7.5 16.5l10.5-10.5-1.5-1.5L7.5 13.5Z"
      />
    </svg>
  );
}


function PriceCard({
  title,
  subtitle,
  price,
  ctaLabel,
  ctaHref,
  features,
  highlight,
  note,
}: CardProps) {
  return (
    <div
      className={[
        "relative flex h-full flex-col rounded-2xl border bg-white/[0.03] p-6 ring-1 transition",
        "border-white/10 ring-white/10",
        highlight
          ? "border-teal-400/40 bg-teal-500/[0.06] ring-teal-400/40 shadow-[0_20px_70px_rgba(13,148,136,.28)]"
          : "hover:border-white/20 hover:bg-white/[0.05]",
      ].join(" ")}
    >
      {highlight && (
        <div className="absolute -top-3 right-4 select-none rounded-full bg-teal-500 px-3 py-1 text-xs font-bold text-white shadow ring-1 ring-white/15">
          Paling Populer
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-zinc-300">{subtitle}</p>}
      </div>

      <ul className="mt-3 space-y-3 text-zinc-200">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 leading-relaxed">
            <CheckIcon className="mt-0.5 flex-none text-teal-400" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-2xl font-extrabold text-white">{price}</span>
      </div>
      {note && <p className="mt-1 text-xs text-zinc-400">{note}</p>}

      <div className="mt-6">
        <a
          href={ctaHref}
          className={[
            "inline-flex w-full items-center justify-center rounded-xl px-5 py-3 font-semibold transition ring-1",
            highlight
              ? "bg-teal-500 text-white ring-white/10 hover:bg-teal-400"
              : "bg-white text-neutral-900 ring-white/10 hover:bg-neutral-100",
          ].join(" ")}
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}

export default function PrivateClass() {
  return (
    <section
      id="kelas"
      aria-labelledby="kelas-title"
      className="relative mx-auto max-w-6xl px-6 py-20 md:py-28"
    >
      {/* background grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-25" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(40% 40% at 50% 50%, rgba(56,189,248,.15) 0%, rgba(56,189,248,0) 70%)",
        }}
      />

      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-xl bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30">
          Private Class
        </span>
        <h2
          id="kelas-title"
          className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          Belajar Copywriting Langsung dengan Founder Ngopypaste
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
          Kalau ebook masih belum cukup, Private Course ini dibuat buat kamu yang
          butuh arahan lebih detail. Belajar 1-on-1 bareng Fajar Febriansyah dengan
          feedback langsung di setiap tulisanmu.
        </p>
      </div>

      {/* Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Regular Class */}
        <PriceCard
          title="Regular Class"
          subtitle="Belajar bareng dalam batch kecil, lebih terjangkau tapi tetap intensif."
          price="Rp 999.000"
          ctaLabel="Daftar Regular Class"
          ctaHref="#daftar-regular"
          features={[
            "5 Pertemuan online interaktif",
            "Belajar step by step dari dasar sampai praktek",
            "Latihan + review singkat di kelas",
            "Hanya 5 slot per batch (batch pertama sedang dibuka)",
            "Kelas dimulai saat slot penuh",
          ]}
          note="Via Zoom/Meet • Materi & tugas terkumpul di Notion"
        />

        {/* VIP 1-on-1 */}
        <PriceCard
          title="VIP 1-on-1 Mentoring (Best Choice)"
          subtitle="Pendampingan pribadi, fokus ke kebutuhan spesifik kamu."
          price="Rp 2.999.000"
          ctaLabel="Ambil VIP 1-on-1 Mentoring"
          ctaHref="#daftar-vip"
          features={[
            "8 Pertemuan private online",
            "Bonus 2 pertemuan (konsultasi / diskusi mendalam)",
            "Materi fleksibel: jualan, freelancing, atau personal brand",
            "Feedback detail + bimbingan intensif langsung",
            "Cocok buat yang serius ingin bangun karir copywriter",
          ]}
          highlight
          note="Jadwal fleksibel • Roadmap personal • Review naskah mendalam"
        />
      </div>
    </section>
  );
}
