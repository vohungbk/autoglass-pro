import type { ReactNode } from "react";
import { InfoIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type InfoNoteProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

/** Bordered information note with an icon, a short title and text (Figma "Coverage qualification"). */
export function InfoNote({ title, children, className }: InfoNoteProps) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-medium border border-border-subtle bg-background-card p-4",
        className,
      )}
    >
      <InfoIcon className="mt-0.5 shrink-0 text-text-primary" />
      <div className="flex flex-col gap-1">
        <p className="text-label text-text-primary">{title}</p>
        <div className="text-body-small text-text-secondary">{children}</div>
      </div>
    </div>
  );
}
