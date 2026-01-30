import { clsx } from "clsx";

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "rounded-xl2 border border-black/10 bg-white/65 shadow-glass backdrop-blur-md",
        className
      )}
    >
      {children}
    </div>
  );
}
