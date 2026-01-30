import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getObjectById } from "@/content/objects";
import { GlassCard } from "@/components/ui/glass-card";
import { HeritageCanvas } from "@/components/three/heritage-canvas";

type Props = {
  params: { id: string };
};

export default function ObjectPage({ params }: Props) {
  const o = getObjectById(params.id);
  if (!o) return notFound();

  return (
    <main className="pt-10 pb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm text-ink/60">Каталог / {o.type}</div>
          <h1 className="mt-2 text-4xl md:text-6xl font-semibold tracking-tight">{o.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink/70">
            <span className="badge">{o.status}</span>
            <span className="text-ink/50">•</span>
            <span>{o.region}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href="/objects" className="btn btn-ghost">Назад</Link>
          <Link href="/community#form" className="btn btn-solid">Предложить объект</Link>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative h-[320px] overflow-hidden rounded-2xl border border-black/10 bg-white">
            <Image src={o.image} alt={o.title} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-4 max-w-[90%] text-sm text-white/75">
              {o.summary}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <GlassCard className="p-5">
              <div className="text-sm text-ink/60">Что даёт цифровой двойник</div>
              <ul className="mt-3 list-disc pl-5 text-sm text-ink/70">
                <li>фиксация текущего состояния и динамики изменений</li>
                <li>проверка проектных решений и реставрационных гипотез</li>
                <li>публичная карточка с источниками и версиями модели</li>
              </ul>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="text-sm text-ink/60">Статус публикации (демо)</div>
              <div className="mt-3 text-sm text-ink/70">
                Модель: <span className="text-ink/85">в разработке</span>
              </div>
              <div className="mt-2 text-sm text-ink/70">
                Источники: <span className="text-ink/85">собраны частично</span>
              </div>
              <div className="mt-2 text-sm text-ink/70">
                Версия карточки: <span className="text-ink/85">v0.1</span>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="lg:col-span-2">
          <GlassCard className="p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-ink/90">3D‑просмотр (демо)</div>
              <div className="text-xs text-ink/55">wireframe</div>
            </div>
            <div className="mt-3 h-[260px] overflow-hidden rounded-xl border border-black/10 bg-white">
              <HeritageCanvas className="h-full w-full" seed={o.modelSeed} />
            </div>
            <p className="mt-3 text-xs text-ink/55">
              Здесь должен быть реальный viewer (glTF/point cloud). Сейчас — лёгкая 3D‑заглушка, чтобы сохранить стиль референсов.
            </p>
          </GlassCard>

          <GlassCard className="mt-4 p-5">
            <div className="text-sm font-semibold text-ink/90">Источники изображения</div>
            <div className="mt-2 text-sm text-ink/70">{o.attribution.title}</div>
            <div className="mt-1 text-sm text-ink/60">{o.attribution.author}</div>
            <div className="mt-1 text-sm text-ink/60">{o.attribution.license}</div>
            <a className="mt-3 inline-block text-sm text-ink/80 underline hover:text-ink" href={o.attribution.source} target="_blank" rel="noreferrer">
              Открыть страницу файла
            </a>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
