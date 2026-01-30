"use client";

import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { objects } from "@/content/objects";
import { motion } from "framer-motion";

export function Objects() {
  return (
    <Section
      kicker="Каталог"
      title="Примеры карточек объектов"
      subtitle="Сейчас — демонстрационные данные. Подключите реальный реестр и 3D‑вьюер на страницах объектов."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {objects.slice(0, 6).map((o, idx) => (
          <motion.div
            key={o.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.03 }}
          >
            <GlassCard className="p-5 h-full">
              <Link href={`/objects/${o.id}`} className="block">
                <div className="relative h-40 overflow-hidden rounded-xl border border-black/10 bg-white">
                  <Image
                    src={o.image}
                    alt={o.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                    priority={idx < 3}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute left-3 top-3">
                    <span className="badge">{o.status}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 text-xs text-white/70">{o.type}</div>
                </div>
              </Link>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="text-base font-semibold leading-snug">{o.title}</div>
              </div>
              <div className="mt-1 text-xs text-ink/55">{o.region}</div>
              <p className="mt-3 text-sm text-ink/70 line-clamp-3">{o.summary}</p>
              <div className="mt-4 flex gap-2">
                <Link href={`/objects/${o.id}`} className="btn btn-solid">Подробнее</Link>
                <Link href="/objects" className="btn btn-ghost">Каталог</Link>
                <Link href="/community#form" className="btn btn-ghost">Участвовать</Link>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-6">
        <Link href="/objects" className="btn btn-pill">Перейти в каталог</Link>
      </div>
    </Section>
  );
}
