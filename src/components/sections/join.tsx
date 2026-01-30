"use client";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";
import { motion } from "framer-motion";

export function Join() {
  return (
    <Section
      kicker="Присоединяйтесь"
      title="Нужны архитекторы, волонтёры и партнёры"
      subtitle="Сайт уже заточен под конверсию: один главный CTA и вторичный для партнёров."
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <GlassCard className="p-7 md:p-9">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <div className="text-2xl md:text-3xl font-semibold tracking-tight">
                Сделаем цифровые копии наследия доступными и верифицируемыми
              </div>
              <p className="mt-3 text-ink/70">
                Участие: создание моделей, сбор источников, помощь в сканировании, экспертиза, партнёрство.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:justify-self-end">
              <Link href="/community#form" className="btn btn-solid">Оставить заявку</Link>
              <Link href="/how" className="btn btn-ghost">Понять процесс</Link>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </Section>
  );
}
