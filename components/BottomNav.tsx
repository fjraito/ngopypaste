"use client";

import { useEffect, useRef, useState } from "react";

const SHOW_OFFSET   = 220; // mulai tampil setelah lewat px ini
const HIDE_UP_DELTA = 90;  // baru hilang kalau sudah scroll naik sejauh ini
const NEAR_TOP      = 100; // dekat top -> sembunyikan
const JITTER        = 3;   // toleransi jitter kecil
export default function BottomNav() {
  const [show, setShow] = useState(false);

  const lastY    = useRef(0);
  const upAnchor = useRef<number | null>(null);
  const prevDir  = useRef<0 | 1 | -1>(0);
  const ticking  = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const handle = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY || 0);
        const dy = y - lastY.current;

        // arah scroll dengan deadzone supaya tidak sensitif
        const dir: 0 | 1 | -1 = dy > JITTER ? 1 : dy < -JITTER ? -1 : 0;

        // set titik “jangkar” saat mulai scroll naik
        if (dir !== prevDir.current) {
          if (dir === -1) upAnchor.current = lastY.current;
          if (dir === 1)  upAnchor.current = null;
          prevDir.current = dir;
        }

        if (!show) {
          // MUNCUL: hanya kalau sudah cukup jauh & memang lagi turun
          if (y > SHOW_OFFSET && dir === 1) setShow(true);
        } else {
          // HILANG: kalau dekat top, atau sudah naik cukup jauh dari jangkar
          const upMoved = upAnchor.current ? upAnchor.current - y : 0;
          if (y < NEAR_TOP || upMoved > HIDE_UP_DELTA) setShow(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    handle(); // sync state di awal
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [show]);

  const items = [
    { href: "#pricing",   label: "Pricing" },
    { href: "#manifesto", label: "Manifesto" },
    { href: "#login",     label: "Login" },
    { href: "#signup",    label: "Sign up", cta: true },
  ];

  return (
    <div
      className={`fixed inset-x-0 bottom-6 z-[60] flex justify-center transition-all duration-500
      ${show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-8"}`}
      aria-hidden={!show}
    >
      <nav
        className={`flex items-center gap-2 rounded-2xl bg-white/90 px-2 py-2 text-sm font-medium text-neutral-900
        ring-1 ring-black/10 shadow-[0_10px_40px_rgba(0,0,0,.15)] backdrop-blur
        transition-transform duration-500 ${show ? "scale-100" : "scale-95"}
        [perspective:1000px]`}  // biar efek 3D keliatan
        role="navigation"
        aria-label="Bottom Navigation"
      >
        {items.map((it, i) => (
          <a
            key={it.label}
            href={it.href}
            className={`group relative rounded-xl px-4 py-2 transition-colors
              ${it.cta ? "bg-neutral-900 text-white hover:bg-neutral-800" : "hover:bg-black/5"}`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span
              className={`block [transform-style:preserve-3d]
                [transform-origin:50%_100%] transition-transform duration-300 ease-out
                group-hover:[transform:rotateX(18deg)_translateY(-1px)]`}
            >
              {it.label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
