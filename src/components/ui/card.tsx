import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLElement> & {
  /** Rendered element. Defaults to a div. Use "article" or "li" when the content calls for it. */
  as?: ElementType;
  /** Adds the card shadow. */
  elevated?: boolean;
};

/** Surface foundation for cards: card background, subtle border, medium radius. */
export function Card({ as: Tag = "div", elevated = false, className, ...rest }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-medium border border-border-subtle bg-background-card p-6 text-text-primary",
        elevated && "shadow-card",
        className,
      )}
      {...rest}
    />
  );
}
