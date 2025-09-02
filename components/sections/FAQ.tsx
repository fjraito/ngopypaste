// components/FAQ.tsx
'use client';

import { useState } from 'react';

type QA = { q: string; a: React.ReactNode };

const FAQS: QA[] = [
  {
    q: 'Apakah program ini cocok untuk pemula?',
    a: 'Ya. Materi dalam ebook maupun private course dirancang agar mudah dipahami bahkan bagi yang belum pernah menulis copy sebelumnya.',
  },
  {
    q: 'Apa perbedaan antara ebook dan private course?',
    a: 'Ebook cocok untuk belajar mandiri dengan panduan praktis yang bisa langsung dipraktekkan. Private course memberi arahan intensif dan umpan balik langsung dari mentor.',
  },
  {
    q: 'Bagaimana sistem pelaksanaan private course?',
    a: 'Kelas berlangsung online via Zoom/Google Meet, jadi bisa diikuti dari mana saja.',
  },
  {
    q: 'Kapan regular class dimulai?',
    a: 'Regular class berjalan setelah slot penuh (5 peserta per batch). Batch pertama sedang dibuka—semakin cepat daftar, semakin cepat mulai.',
  },
  {
    q: 'Apakah materi private course bisa diakses ulang?',
    a: 'Sesi dilakukan live agar interaktif. Peserta diperbolehkan merekam untuk kebutuhan belajar pribadi.',
  },
  {
    q: 'Apakah tersedia sertifikat?',
    a: 'Tidak ada sertifikat formal. Fokusnya adalah skill menulis copy yang benar-benar bisa dipakai di dunia nyata.',
  },
  {
    q: 'Bagaimana jika mengalami kesulitan saat belajar?',
    a: (
      <ul className="list-disc pl-5">
        <li>Regular class: bisa diskusi selama sesi.</li>
        <li>VIP 1-on-1: bonus 2 pertemuan untuk konsultasi/diskusi mendalam.</li>
      </ul>
    ),
  },
];

function Item({ q, a }: QA) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">
      <button
        className="group flex w-full items-center justify-between text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-base sm:text-lg font-semibold text-white">{q}</span>
        <span
          className={`ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        >
          {/* chevron */}
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* smooth collapse */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
        }`}
      >
        <div className="overflow-hidden text-zinc-300 leading-relaxed">{a}</div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-white">FAQ</h2>
        <p className="mt-3 text-center text-zinc-400">Pertanyaan yang sering ditanyakan.</p>

        <div className="mt-10 space-y-4">
          {FAQS.map((qa, i) => (
            <Item key={i} {...qa} />
          ))}
        </div>
      </div>
    </section>
  );
}
