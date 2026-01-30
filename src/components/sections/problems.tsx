"use client";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";

const problems = [
  {
    title: "Утрата и ухудшение состояния",
    text: "Часть объектов в неудовлетворительном/аварийном состоянии. Цифровая фиксация помогает сохранить облик и данные даже при рисках утраты.",
  },
  {
    title: "Недостаток финансирования",
    text: "Реставрационные программы долгие и дорогие. Цифровые модели повышают прозрачность, помогают приоритизировать и привлекать партнёров.",
  },
  {
    title: "Отсутствие хозяина",
    text: "У ряда объектов сложная собственность и ответственность. Публичная цифровая карточка объекта помогает видимости проблемы.",
  },
];

export function Problems() {
  return (
    <Section
      kicker="Фокус"
      title="Три причины, почему цифровая фиксация нужна сейчас"
      subtitle="Это не замена реставрации. Это инфраструктура данных: единый формат, публичные карточки, цифровые копии и вовлечение сообщества."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {problems.map((p, idx) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
          >
            <GlassCard className="p-6 h-full">
              <div className="text-lg font-semibold">{p.title}</div>
                <p className="mt-3 text-sm text-ink/70">{p.text}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
