import Link from "next/link";

import { Section } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";

export default function MapPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      <Section
        kicker="Данные и география"
        title="Интерактивная карта ОКН по субъектам РФ"
        subtitle="Хороплет по количеству объектов культурного наследия (квантили). Дата среза указана на карте."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/okn-map/index.html" className="btn btn-pill" target="_blank" rel="noreferrer">
            Открыть на весь экран
          </Link>
          <a href="/okn-map/okn_counts_by_subject.csv" className="btn btn-ghost" target="_blank" rel="noreferrer">
            Скачать CSV
          </a>
          <a
            href="/okn-map/okn_russia_subjects_enriched.geojson"
            className="btn btn-ghost"
            target="_blank"
            rel="noreferrer"
          >
            Скачать GeoJSON
          </a>
        </div>

        <GlassCard className="mt-6 overflow-hidden">
          <div className="relative h-[70vh] min-h-[540px]">
            <iframe
              title="ОКН по субъектам РФ — интерактивная карта"
              src="/okn-map/index.html"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </GlassCard>
      </Section>
    </main>
  );
}
