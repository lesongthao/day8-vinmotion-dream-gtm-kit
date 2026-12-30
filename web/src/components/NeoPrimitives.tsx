import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "main" | "yellow" | "green" | "red" | "white";
}

const BADGE_BG: Record<NonNullable<BadgeProps["tone"]>, string> = {
  main: "bg-[#5294ff] text-black",
  yellow: "bg-[#facc00] text-black",
  green: "bg-[#05e17a] text-black",
  red: "bg-[#ff4d50] text-white",
  white: "bg-white text-black",
};

export function NeoBadge({ children, tone = "white" }: BadgeProps) {
  return <span className={`neo-badge ${BADGE_BG[tone]}`}>{children}</span>;
}

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <NeoBadge tone="yellow">{kicker}</NeoBadge>
      </div>
      <h2 className="text-2xl font-extrabold tracking-tight text-black sm:text-3xl">{title}</h2>
      <p className="max-w-3xl text-sm leading-relaxed text-black/80 sm:text-base">{description}</p>
    </div>
  );
}

interface SpecChipRowProps {
  items: string[];
  tone?: "white" | "yellow" | "green" | "main";
}

export function SpecChipRow({ items, tone = "white" }: SpecChipRowProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <NeoBadge key={item} tone={tone}>
          {item}
        </NeoBadge>
      ))}
    </div>
  );
}
