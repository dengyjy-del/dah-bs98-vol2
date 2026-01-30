import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white/60">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-ink/90">Цифровое архитектурное наследие</div>
            <div className="mt-2 text-sm text-ink/60">
              Демонстрационный сайт-шаблон. Замените тексты, объекты и формы на боевые.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="btn btn-ghost" href="/objects">Каталог</Link>
            <Link className="btn btn-ghost" href="/how">Механизм</Link>
            <Link className="btn btn-ghost" href="/credits">Источники</Link>
            <Link className="btn btn-solid" href="/community#form">Присоединиться</Link>
          </div>
        </div>

        <div className="mt-8 text-xs text-ink/50">
          © {new Date().getFullYear()} • Не является официальным ресурсом органов власти.
        </div>
      </div>
    </footer>
  );
}
