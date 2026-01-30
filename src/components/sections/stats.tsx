"use client";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";

const stats = [
  { k: "158 168", t: "ОКН в РФ", s: "По данным Минкультуры РФ (открытые данные)." },
  { k: "6 392", t: "ОКН в Санкт‑Петербурге", s: "Открытые данные по региону." },
  { k: "2 425", t: "ОКН в Ленинградской области", s: "Открытые данные по региону." },
  { k: "≈16%", t: "В неудовлетворительном состоянии", s: "Оценка по публичным материалам/докладам." },
];

export function Stats() {
  return (
    <Section
      id="about"
      kicker="Масштаб"
      title="Проблема измерима — и её можно визуализировать"
      subtitle="Сайт уже подготовлен под верифицируемые цифры и источники. В боевой версии добавьте ссылки на реестр и методику."
    >
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((x, idx) => (
          <motion.div
            key={x.t}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
          >
            <GlassCard className="p-5 h-full">
              <div className="text-3xl font-semibold tracking-tight">{x.k}</div>
              <div className="mt-1 text-sm text-ink/70">{x.t}</div>
              <div className="mt-3 text-xs text-ink/55">{x.s}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
