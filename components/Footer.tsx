// components/Footer.tsx
'use client';

import Link from 'next/link';

function BrandMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="np-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <path
        d="M7.5 7.5a4 4 0 0 1 5.657 0l.343.343a1.5 1.5 0 1 0 2.121-2.121l-.343-.343a7 7 0 1 0-9.9 9.9l.343.343a1.5 1.5 0 1 0 2.121-2.121l-.343-.343a4 4 0 0 1 0-5.657Z"
        fill="url(#np-grad)"
      />
      <path
        d="M16.5 16.5a4 4 0 0 1-5.657 0l-.343-.343a1.5 1.5 0 1 0-2.121 2.121l.343.343a7 7 0 1 0 9.9-9.9l-.343-.343a1.5 1.5 0 1 0-2.121 2.121l.343.343a4 4 0 0 1 0 5.657Z"
        fill="url(#np-grad)"
        opacity=".7"
      />
    </svg>
  );
}

function IconX(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 3H21l-6.43 7.35L22 21h-5.59l-4.37-5.24L6.01 21H3.25l6.92-7.91L2 3h5.7l4.02 4.86L18.24 3Zm-1.96 16h1.46L7.84 5H6.34L16.28 19Z" />
    </svg>
  );
}

function IconInstagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="ig" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB14F" />
          <stop offset="1" stopColor="#FF5EA3" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ig)"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5Zm0 2a3.5 3.5 0 1 0 3.5 3.5A3.5 3.5 0 0 0 12 9.5Zm6.25-3a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 18.25 6.5Z"
      />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  const linkCls = 'text-zinc-400 hover:text-white transition';
  const colTitle = 'text-sm font-semibold text-white';
  const colList = 'mt-4 space-y-3 text-sm';

  return (
    <footer className="bg-background text-zinc-300 border-t border-white/10">
      {/* top grid */}
      <div className="mx-auto max-w-7xl px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* brand */}
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <span className="text-xl font-semibold text-white">Ngopypaste</span>
          </div>
          <p className="mt-4 text-sm text-zinc-400 max-w-md">
            Ruang belajar copywriting dengan materi praktis, contoh nyata, dan bimbingan yang relevan
            untuk jualan dan karier remote.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <Link href="https://x.com" aria-label="X / Twitter" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition">
              <IconX className="h-5 w-5 text-white" />
            </Link>
            <Link href="https://instagram.com" aria-label="Instagram" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition">
              <IconInstagram className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Product */}
        <div>
          <h4 className={colTitle}>Product</h4>
          <ul className={colList}>
            <li><Link href="#features" className={linkCls}>Features</Link></li>
            <li><Link href="#pricing" className={linkCls}>Pricing</Link></li>
            <li><Link href="#faq" className={linkCls}>FAQ</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className={colTitle}>Company</h4>
          <ul className={colList}>
            <li><Link href="#about" className={linkCls}>About</Link></li>
            <li><Link href="#blog" className={linkCls}>Blog</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className={colTitle}>Legal</h4>
          <ul className={colList}>
            <li><Link href="/privacy" className={linkCls}>Privacy Policy</Link></li>
            <li><Link href="/terms" className={linkCls}>Terms of Service</Link></li>
            <li><Link href="/cookies" className={linkCls}>Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* divider + copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-zinc-400">
          © {year} Ngopypaste. All rights reserved.
        </div>
      </div>

     {/* disclaimer paling bawah (tanpa judul & 1 paragraf) */}
<div className="border-t border-white/10 bg-white/[0.02]">
  <div className="mx-auto max-w-7xl px-6 py-8">
    <p className="text-xs leading-relaxed text-zinc-400">
      Ngopypaste adalah platform edukasi yang berfokus pada pembelajaran copywriting. Seluruh materi
      yang disediakan, baik dalam bentuk ebook maupun private course, ditujukan untuk tujuan edukasi
      dan pengembangan keterampilan. Tidak ada jaminan hasil yang sama bagi setiap individu; pencapaian
      dalam hal penjualan, karir, maupun peluang kerja remote sangat bergantung pada usaha, konsistensi,
      dan faktor eksternal lainnya di luar kendali Ngopypaste. Segala bentuk contoh dan studi kasus yang
      ditampilkan hanya bersifat ilustrasi untuk kepentingan pembelajaran.
    </p>
  </div>
</div>
    </footer>
  );
}
