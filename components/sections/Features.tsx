// components/sections/Features.tsx
export default function Features() {
  const items = [
    {
      icon: "✍️",
      title: "Template siap pakai",
      text: "Headline, hook, CTA, dan struktur yang bisa langsung diterapkan di niche kamu.",
      mockupClass: "from-teal-400/15 to-transparent",   // warna mockup
    },
    {
      icon: "🎯",
      title: "Praktis dan fokus",
      text: "Tidak kebanyakan teori. Langsung ke contoh dan kerangka yang sudah teruji.",
      mockupClass: "from-cyan-400/15 to-transparent",
    },
    {
      icon: "🧠",
      title: "Mentoring 1 on 1",
      text: "Sesi privat untuk audit copy, revisi, dan strategi penulisan yang pas.",
      mockupClass: "from-indigo-400/15 to-transparent",
    },
  ];

  return (
    <section id="fitur" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Kenapa Ngopypaste</h2>
        <p className="mx-auto mt-3 max-w-2xl text-zinc-300">
          Materi yang langsung bisa dipakai untuk jualan, promosi, dan personal branding.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <article
            key={it.title}
            className="glow-card group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1"
          >
            {/* MOCKUP/ILUSTRASI – ganti blok ini pakai <Image> jika sudah punya file */}
            <div className={`mb-5 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${it.mockupClass}`}>
              <div className="aspect-[16/9] w-full grid place-items-center text-xs text-zinc-400">
                Ilustrasi / Mockup
              </div>
            </div>

            {/* KONTEN */}
            <div className="mb-2 text-3xl">{it.icon}</div>
            <h3 className="text-lg font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{it.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
