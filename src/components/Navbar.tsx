'use client';

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#agenda", label: "Agenda" },
  { href: "#artesania", label: "Artesanía" },
  { href: "#faq", label: "Preguntas" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <Link href="#" className="text-lg font-semibold text-white">
          Barbería Áurea
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-white/90 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#agenda"
            className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25"
          >
            Reservar
          </Link>
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Abrir menú"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition ${
                open ? "opacity-0" : "top-1.5"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-full bg-current transition ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>
      {open ? (
        <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-3 rounded-3xl border border-white/10 bg-black/70 px-6 py-6 text-base font-medium text-white shadow-2xl backdrop-blur sm:px-10 lg:px-16 md:hidden">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-2 py-2 transition hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#agenda"
            className="rounded-full bg-white/15 px-4 py-2 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25"
            onClick={() => setOpen(false)}
          >
            Reservar cita
          </Link>
        </div>
      ) : null}
    </header>
  );
}
