"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const navigation = [
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 40));

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-[9999] flex justify-center px-3 sm:px-4">
      <motion.nav
        aria-label="Main navigation"
        initial={false}
        animate={{
          maxWidth: scrolled ? 820 : 1200,
          borderRadius: 999,
          paddingTop: scrolled ? 6 : 10,
          paddingBottom: scrolled ? 6 : 10,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className="relative flex w-full items-center justify-between border border-zinc-200/90 bg-white/90 px-3 text-zinc-800 shadow-lg shadow-zinc-900/5 backdrop-blur-xl sm:px-6"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="shrink-0 rounded-full px-2 font-serif text-xs tracking-tight text-zinc-900 transition-all duration-300 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 sm:px-3 sm:text-sm"
        >
          Dr. Amin<span className="text-emerald-800">.</span>
        </Link>

        <motion.div
          animate={{ gap: scrolled ? 4 : 10 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="hidden items-center sm:flex"
        >
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} className="nav-item">
              {label}
            </Link>
          ))}
        </motion.div>

        <Link
          href="/amin-abdi-ismail-cv.pdf"
          download
          target="_blank"
          className="ml-2 hidden shrink-0 items-center gap-1.5 rounded-full bg-zinc-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-px hover:bg-emerald-900 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 sm:inline-flex sm:px-4 sm:text-sm"
        >
          <Download aria-hidden="true" className="size-3.5 sm:size-4" />
          Download CV
        </Link>

        <button
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-10 items-center justify-center rounded-full text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 sm:hidden"
        >
          <span className="relative size-5">
            <Menu
              aria-hidden="true"
              className={`absolute inset-0 size-5 transition-all duration-200 ${
                menuOpen
                  ? "rotate-45 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute inset-0 size-5 transition-all duration-200 ${
                menuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-45 scale-0 opacity-0"
              }`}
            />
          </span>
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              aria-hidden={!menuOpen}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] origin-top overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/95 p-2 shadow-xl shadow-zinc-900/10 backdrop-blur-xl sm:hidden"
            >
              <div className="flex flex-col">
                {navigation.map(({ href, label }, index) => (
                  <Link
                    key={href}
                    href={href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                    style={{ transitionDelay: `${index * 35}ms` }}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-700 transition-all duration-200 hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  href="/amin-abdi-ismail-cv.pdf"
                  download
                  target="_blank"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download CV
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
