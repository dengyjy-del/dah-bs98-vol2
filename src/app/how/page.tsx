import { HowItWorks } from "@/components/sections/how-it-works";

export default function HowPage() {
  return (
    <div className="pt-10 pb-16">
      <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Как это работает</h1>
      <p className="mt-3 text-ink/70 max-w-2xl">
        От выбора объекта и 3D‑сканирования до создания модели и публикации в каталоге.
      </p>
      <div className="mt-10">
        <HowItWorks />
      </div>
    </div>
  );
}
