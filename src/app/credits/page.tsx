import Link from "next/link";
import { objects } from "@/content/objects";

export const metadata = {
  title: "Источники изображений — Цифровое архитектурное наследие",
};

export default function CreditsPage() {
  // Убираем дубликаты по source
  const items = Array.from(
    new Map(objects.map((o) => [o.attribution.source, o.attribution])).values()
  );

  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Источники изображений</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/60">
            На демо‑сайте используются изображения из Wikimedia Commons. Проверьте условия лицензий на страницах файлов
            и укажите атрибуцию в вашем боевом проекте.
          </p>
        </div>
        <Link href="/" className="btn btn-ghost">На главную</Link>
      </div>

      <div className="mt-8 grid gap-4">
        {items.map((a) => (
          <div key={a.source} className="rounded-2xl border border-black/10 bg-white/65 p-5">
            <div className="text-sm font-semibold text-ink/90">{a.title}</div>
            <div className="mt-1 text-sm text-ink/60">Автор/источник: {a.author}</div>
            <div className="mt-1 text-sm text-ink/60">Лицензия: {a.license}</div>
            <div className="mt-2 text-sm">
              <a className="text-ink/80 underline hover:text-ink" href={a.source} target="_blank" rel="noreferrer">
                Страница файла
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
