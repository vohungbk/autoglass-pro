import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Rendered element. Defaults to a div. */
  as?: ElementType;
};

/** Centered content wrapper: max 1280 px of content plus responsive page padding. */
export function Container({ as: Tag = "div", className, ...rest }: ContainerProps) {
  return <Tag className={cn("page-container", className)} {...rest} />;
}
