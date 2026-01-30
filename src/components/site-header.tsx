"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { clsx } from "clsx";
import { useMemo } from "react";

const nav = [
  { href: "/#about", label: "Инициатива" },
  { href: "/how", label: "Механизм" },
  { href: "/map", label: "Карта" },
  { href: "/objects", label: "Объекты" },
  { href: "/community", label: "Сообщество" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 180], [0, 10]);
  const opacity = useTransform(scrollY, [0, 180], [0.0, 1.0]);

  const glassStyle = useMemo(
    () => ({
      backdropFilter: `blur(${blur.get()}px)`,
    }),
    [blur]
  );

  return (
    <motion.header
      style={{ opacity }}
      className={clsx(
        "sticky top-0 z-40 border-b border-black/10 bg-white/70"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" style={glassStyle}>
        <Link href="/" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_18px_rgba(245,71,56,0.65)]" />
          <span className="text-sm font-semibold tracking-tight text-ink/90">
            Цифровое архитектурное наследие
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-sm text-ink/70 hover:text-ink transition">
              {i.label}
            </Link>
          ))}
          <Link href="/community#form" className="btn btn-pill">Связаться</Link>
        </nav>

        <Link href="/community#form" className="btn btn-pill md:hidden">
          Контакты
        </Link>
      </div>
    </motion.header>
  );
}
