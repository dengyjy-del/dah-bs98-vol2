"use client";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";

const steps = [
  { n: "01", t: "Выбор объектов", d: "Приоритизация: значимость, состояние, доступность для сканирования, интерес сообщества." },
  { n: "02", t: "3D‑сканирование", d: "Фиксация геометрии (облако точек) и фотоматериалов для последующей сборки модели." },
  { n: "03", t: "Назначение автора модели", d: "«Цифровой архитектор» берёт объект в работу, согласует сроки и формат результата." },
  { n: "04", t: "Сборка и контроль качества", d: "Единые критерии: масштаб, детализация, корректность геометрии, материалы, метаданные." },
  { n: "05", t: "Публикация на платформе", d: "Карточка объекта: 3D‑просмотр, описания, источники, статус, обновления и версия модели." },
];

export function HowItWorks() {
  return (
    <Section
      kicker="Процесс"
      title="От сканирования до опубликованной 3D‑модели"
      subtitle="Секция сделана под «прозрачный механизм»: удобно для партнёров, волонтёров и доноров."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s, idx) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: idx * 0.04 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-lg font-semibold">{s.t}</div>
                <div className="text-sm text-ink/45">{s.n}</div>
              </div>
              <p className="mt-3 text-sm text-ink/70">{s.d}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
