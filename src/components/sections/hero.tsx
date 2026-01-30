"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { HeritageCanvas } from "@/components/three/heritage-canvas";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/65 shadow-soft">
      <div className="absolute inset-0 hero-bg" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none vignette" aria-hidden="true" />

      <div className="absolute right-6 top-6 hidden w-[420px] md:block">
        <div className="rounded-2xl border border-black/10 bg-white/70 p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="text-xs text-ink/60">3D‑превью (демо)</div>
            <div className="text-xs text-ink/50">wireframe</div>
          </div>
          <div className="mt-3 h-[260px] overflow-hidden rounded-xl border border-black/10 bg-white">
            <HeritageCanvas className="h-full w-full" seed={33} />
          </div>
          <div className="mt-3 text-xs text-ink/55">
            В боевой версии здесь подключаются реальные 3D‑модели объектов.
          </div>
        </div>
      </div>

      <div className="relative px-6 py-14 md:px-12 md:py-20 md:pr-[480px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-3 py-1 text-xs text-ink/70">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Инициатива по цифровому сохранению ОКН
          </div>

          <h1 className="mt-6 text-5xl leading-[0.95] md:text-7xl font-semibold tracking-tight">
            Цифровое
            <span className="block text-ink/60">архитектурное</span>
            наследие
          </h1>

          <p className="mt-5 text-base md:text-lg text-ink/70 max-w-2xl">
            Воссоздаём объекты культурного наследия России в цифровых моделях: от 3D‑сканирования и облака точек до
            публикации 3D‑объектов, исторических описаний и маршрутов.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/objects" className="btn btn-solid">Смотреть объекты</Link>
            <Link href="/community#form" className="btn btn-ghost">Присоединиться</Link>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <GlassCard className="p-5">
            <div className="text-sm text-ink/60">Старт</div>
            <div className="mt-1 text-lg font-semibold">Санкт‑Петербург и Ленобласть</div>
            <div className="mt-2 text-sm text-ink/70">Пилотные объекты, методика, критерии качества.</div>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="text-sm text-ink/60">Цель</div>
            <div className="mt-1 text-lg font-semibold">100 объектов за 2026–2030</div>
            <div className="mt-2 text-sm text-ink/70">С фокусом на фасадные модели и ключевые детали.</div>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="text-sm text-ink/60">Механизм</div>
            <div className="mt-1 text-lg font-semibold">Сообщество «цифровых архитекторов»</div>
            <div className="mt-2 text-sm text-ink/70">Отбор, распределение задач, публикация на платформе.</div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
