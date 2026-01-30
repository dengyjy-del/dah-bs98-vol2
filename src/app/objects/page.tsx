import { objects } from "@/content/objects";
import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";
import Image from "next/image";

export default function ObjectsPage() {
  return (
    <div className="pt-10 pb-16">
      <div className="mb-6">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Объекты</h1>
        <p className="mt-3 text-ink/70 max-w-2xl">
          Каталог цифровых моделей. Это демо-страница: подключите реальный реестр и 3D‑просмотр по мере готовности.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {objects.map((o) => (
          <GlassCard key={o.id} className="p-5">
            <Link href={`/objects/${o.id}`} className="block">
              <div className="relative h-44 overflow-hidden rounded-xl border border-black/10 bg-white">
                <Image src={o.image} alt={o.title} fill sizes="(max-width: 768px) 100vw, 520px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute left-3 top-3"><span className="badge">{o.status}</span></div>
                <div className="absolute bottom-3 left-3 text-xs text-white/70">{o.type}</div>
              </div>
            </Link>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-medium">{o.title}</div>
                <div className="mt-1 text-sm text-ink/70">{o.region}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink/70">{o.summary}</p>
            <div className="mt-4 flex gap-3">
              <Link href={`/objects/${o.id}`} className="btn btn-solid">Открыть карточку</Link>
              <Link href="/community#form" className="btn btn-ghost">Добавить объект</Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
