// components/PainPoints.tsx
export default function PainPoints() {
  return (
    <section id="painpoints" className="relative overflow-hidden py-28">
      {/* floating icons */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <span className="icon-bubble left-[-10px] top-10 float-slow">💬</span>
        <span className="icon-bubble right-8 top-20 float-slow" style={{animationDelay:".3s"}}>🎥</span>
        <span className="icon-bubble left-6 bottom-16 float-slow" style={{animationDelay:".6s"}}>🔍</span>
        <span className="icon-bubble right-[-6px] bottom-20 float-slow" style={{animationDelay:".9s"}}>📅</span>
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm font-semibold text-teal-300/80">
          Mau belajar copywriting, tapi selalu berhenti di tengah jalan
        </p>

        <h2 className="mx-auto mt-3 max-w-5xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
     Kebanyakan teori bikin stuck, pas mau praktek malah bingung mulai dari mana?
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-pretty text-zinc-300">
          Dengan panduan step by step, kamu bisa belajar copywriting dengan cara yang praktis, sambil bangun skill buat jualan, kerja remote, dan memulai karir sebagai copywriter.
        </p>

        {/* chips */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-left">
          {[
            ["Mulai dari nol tanpa ribet", "Nggak perlu background khusus. Semua materi dijelasin dengan bahasa ringan, biar gampang nyantol."],
            ["Langsung praktek", "Daripada kebanyakan teori, kamu langsung latihan nulis copy nyata yang bisa dipakai buat jualan atau portofolio."],
            ["Kerangka yang gampang diikuti", "Belajar pakai pola yang jelas, biar copywriting nggak lagi kerasa “acak-acakan” waktu ditulis."],
            ["Belajar skill yang dibayar mahal", "Copywriting itu skill yang bisa bikin kamu kerja remote, dapetin klien global, atau ningkatin penjualan."],
            ["Feedback biar makin pede", "Tulisanmu nggak dibiarkan begitu aja. Ada arahan supaya kamu tahu mana yang oke dan mana yang perlu diperbaiki."],
            ["Grup Diskusi", "Belajar bareng orang lain yang sama-sama pengen jadi copywriter, biar nggak gampang nyerah di tengah jalan."],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 ring-1 ring-black/5 backdrop-blur transition"
            >
              <div className="mb-1 text-[15px] font-semibold text-white">{title}</div>
              <p className="text-sm leading-relaxed text-zinc-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
