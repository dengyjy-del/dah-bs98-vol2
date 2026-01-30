import "./globals.css";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Цифровое архитектурное наследие",
  description: "Воссоздаём объекты культурного наследия России в цифровых моделях — от сканирования до публикации 3D.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <div className="min-h-dvh bg-mist text-ink">
          <div className="bg-grid">
            <div className="noise" aria-hidden="true" />
            <SiteHeader />
            <main className="mx-auto max-w-6xl px-5 pb-24">{children}</main>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
