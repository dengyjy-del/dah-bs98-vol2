import { GlassCard } from "@/components/ui/glass-card";

export default function CommunityPage() {
  return (
    <div className="pt-10 pb-16">
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Сообщество</h1>
      <p className="mt-3 text-ink/70 max-w-3xl">
        Мы ищем волонтёров, архитекторов, представителей администрации и всех, кому небезразлично культурное наследие.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <GlassCard className="p-6">
          <div className="text-xl font-semibold">Стать «цифровым архитектором»</div>
          <p className="mt-2 text-ink/70">
            Берёте объект в работу, создаёте цифровую модель по критериям качества, помогаете с историческими материалами.
          </p>
          <div className="mt-4">
            <a className="btn btn-solid" href="#form">Оставить заявку</a>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="text-xl font-semibold">Партнёрство и поддержка</div>
          <p className="mt-2 text-ink/70">
            Оборудование, доступ к архивам, экспертиза, финансирование сканирования/обработки, инфоподдержка.
          </p>
          <div className="mt-4">
            <a className="btn btn-ghost" href="#form">Стать партнёром</a>
          </div>
        </GlassCard>
      </div>

      <div id="form" className="mt-10">
        <GlassCard className="p-6">
          <div className="text-xl font-semibold">Форма заявки (демо)</div>
          <p className="mt-2 text-ink/70">
            Здесь обычно подключают форму (Tally/Typeform/своя) и CRM. В демо оставлена заготовка разметки.
          </p>
          <form className="mt-5 grid gap-3 md:grid-cols-2">
            <input className="input" placeholder="Имя" />
            <input className="input" placeholder="Email" />
            <input className="input md:col-span-2" placeholder="Ссылка на портфолио / GitHub / Behance" />
            <textarea className="input md:col-span-2 min-h-28" placeholder="Коротко о себе и чем хотите помочь" />
            <button type="button" className="btn btn-solid md:col-span-2">Отправить (заглушка)</button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
