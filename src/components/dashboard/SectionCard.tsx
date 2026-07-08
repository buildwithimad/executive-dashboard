import { ReactNode } from "react";
import clsx from "clsx";

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export default function SectionCard({
  children,
  className,
}: SectionCardProps) {
  return (
    <div
      className={clsx(
        "rounded-sm border border-[var(--dashboard-border)] bg-white overflow-hidden",
        className
      )}
    >
      {children}
    </div>
  );
}