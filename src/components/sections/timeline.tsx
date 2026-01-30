"use client";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";
import { useMemo, useRef } from "react";

type Item = {
  year: string;
  title: string;
  text: string;
};

const items: Item[] = [
  { year: "2026", title: "Пилот", text: "Первые объекты, методика, критерии качества, витрина моделей." },
  { year: "2027", title: "Масштабирование", text: "Поток сканирования, расширение пула авторов, стабильные публикации." },
  { year: "2028", title: "Каталог и карта", text: "Единый каталог, карта объектов, версии моделей и история изменений." },
  { year: "2029", title: "Новые регионы", text: "Подключение партнёров и команд в регионах по шаблону методологии." },
  { year: "2030", title: "100 объектов", text: "Результат пятилетки: портфель объектов и устойчивый процесс." },
];

export function Timeline() {
  const constraintsRef = useRef<HTMLDivElement | null>(null);

  const cards = useMemo(
    () =>
      items.map((it) => (
        <GlassCard key={it.year} className="min-w-[280px] md:min-w-[340px] p-6">
          <div className="flex items-center justify-between">
            <span className="badge">{it.year}</span>
            <span className="h-2 w-2 rounded-full bg-black/20" />
          </div>
          <div className="mt-3 text-xl font-semibold">{it.title}</div>
          <p className="mt-2 text-sm text-ink/70">{it.text}</p>
        </GlassCard>
      )),
    []
  );

  return (
    <Section
      kicker="Дорожная карта"
      title="Горизонтальный таймлайн как в референсе — но про вашу инициативу"
      subtitle="Карточки перетаскиваются мышью/тачем. В боевой версии сюда добавляют KPI, партнёров и даты запусков."
    >
      <div ref={constraintsRef} className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/60">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-mist to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-mist to-transparent" />
        <motion.div
          drag="x"
          dragConstraints={constraintsRef}
          dragElastic={0.08}
          className="flex gap-4 p-6 cursor-grab active:cursor-grabbing"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          {cards}
        </motion.div>
      </div>
    </Section>
  );
}
