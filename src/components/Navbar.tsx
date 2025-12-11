"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Sellers", href: "/#solutions" },
  { label: "Buyers", href: "/#buyers" },
  { label: "Features", href: "/#features" },
  { label: "Education", href: "/#education" },
  // { label: "Services", href: "/#services" },
  // { label: "Tools", href: "/#tools" },
  // { label: "Demo", href: "/prototype" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-[var(--color-sage)]/60 bg-white/95 backdrop-blur transition-colors">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-6 lg:px-10 xl:px-16">
        <a href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="relative h-9 w-9">
            <Image
              src={logo}
              alt="SmartSell logo"
              fill
              className="object-contain"
              sizes="36px"
              priority
            />
          </span>
          <span className="text-2xl font-bold tracking-tight text-[var(--color-primary)]">
            SmartSell
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-8 text-sm font-medium text-[var(--color-text)] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-2 transition hover:text-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-8 hidden md:flex">
          <a
            href="/prototype"
            className="rounded-lg bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-[#6b8e23] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-primary)]/40"
          >
            Demo
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center rounded-md border border-[var(--color-sage)] md:hidden"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">Toggle navigation</span>
          <span
            aria-hidden="true"
            className={`block h-0.5 w-6 bg-[var(--color-text)] transition-transform ${
              isMenuOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`mt-1 block h-0.5 w-6 bg-[var(--color-text)] transition-opacity ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            aria-hidden="true"
            className={`mt-1 block h-0.5 w-6 bg-[var(--color-text)] transition-transform ${
              isMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`border-t border-[var(--color-sage)]/60 bg-white md:hidden ${
          isMenuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-6 lg:px-10 xl:px-16 py-4 text-[var(--color-text)]">
          {navLinks.map((link) => (
            <a
              key={`mobile-${link.href}`}
              href={link.href}
              className="text-base font-medium transition hover:text-[var(--color-primary)]"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/prototype"
            className="rounded-lg bg-[var(--color-primary)] px-5 py-2 text-center text-sm font-semibold text-white shadow transition hover:bg-[#6b8e23]"
            onClick={closeMenu}
          >
            Demo
          </a>
        </div>
      </div>
    </header>
  );
}
