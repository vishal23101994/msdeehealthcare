"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ===== Scroll shrink ===== */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Why Us", href: "/why-us" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        backdrop-blur-md border-b border-white/10
        transition-all duration-300
        ${scrolled ? "bg-[#0b1028]/95 h-16" : "bg-[#0b1028]/85 h-20"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link href="/" className="flex items-center gap-4 group animate-fadeIn">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/60 via-cyan-400/40 to-indigo-500/40 blur-[6px] opacity-70 group-hover:opacity-100 transition" />
            <div className="relative w-11 h-11 rounded-full bg-[#0b1028] border border-white/20 flex items-center justify-center group-hover:scale-105 transition">
              <Image
                src="/logo.png"
                alt="MSDEE Healthcare Logo"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="leading-tight">
            <p className="text-lg font-bold text-white group-hover:text-[var(--msdee-primary)] transition">
              MSDEE Healthcare
            </p>
            <p className="text-xs text-white/60 tracking-wide">
              Services Pvt. Ltd.
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative group"
              >
                <span
                  className={`
                    transition
                    ${isActive ? "text-white" : "text-white/80 group-hover:text-white"}
                  `}
                >
                  {item.label}
                </span>
                <span
                  className={`
                    absolute -bottom-1 left-0 h-[2px] bg-[var(--msdee-primary)]
                    transition-all duration-300
                    ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                  `}
                />
              </Link>
            );
          })}
        </nav>

        {/* ================= CTA (Desktop) ================= */}
        <Link
          href="/contact"
          className="hidden md:inline-flex bg-[var(--msdee-primary)] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 hover:shadow-lg transition"
        >
          Consult Now
        </Link>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="space-y-1.5">
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
            <span className="block w-6 h-[2px] bg-white" />
          </div>
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="md:hidden bg-[#0b1028]/95 border-t border-white/10">
          <div className="px-6 py-6 space-y-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block text-lg font-medium ${
                  pathname === item.href
                    ? "text-[var(--msdee-primary)]"
                    : "text-white/80"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-[var(--msdee-primary)] text-white py-3 rounded-xl font-semibold"
            >
              Consult Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
