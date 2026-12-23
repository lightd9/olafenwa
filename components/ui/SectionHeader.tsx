import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  className?: string;
}

export function SectionHeader({ title, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center gap-4", className)}>
      <h2
        className={cn(
          "font-mono text-[12px] uppercase tracking-widest",
          "text-[var(--color-muted)]",
        )}
      >
        {title}
      </h2>
      <div className="h-px flex-1 bg-[var(--color-line)]" />
    </div>
  );
}
