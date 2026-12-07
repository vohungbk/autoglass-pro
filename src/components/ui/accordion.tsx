"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { PlusMinusIcon } from "./icons";

export type AccordionItemData = {
  id: string;
  question: ReactNode;
  answer: ReactNode;
};

type AccordionProps = {
  items: AccordionItemData[];
  /** Ids of items that start expanded. */
  defaultOpenIds?: string[];
  className?: string;
  /** Heading level of each question, so the page outline stays correct. Defaults to 3. */
  headingLevel?: 2 | 3 | 4 | 5;
};

/**
 * FAQ-style disclosure list. Each question is a native button that exposes its
 * expanded state and panel relationship. Enter and Space toggle it. Items are independent.
 */
export function Accordion({
  items,
  defaultOpenIds = [],
  className,
  headingLevel = 3,
}: AccordionProps) {
  const Heading = `h${headingLevel}` as const;
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  function toggle(id: string) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div
            key={item.id}
            className={cn(
              "transition-emphasis relative overflow-hidden rounded-medium border bg-background-card has-[button:focus-visible]:outline-solid has-[button:focus-visible]:outline-[length:var(--focus-ring-width)] has-[button:focus-visible]:outline-offset-[var(--focus-ring-offset)] has-[button:focus-visible]:outline-border-focus",
              open ? "border-brand-primary/60 shadow-card" : "border-border-subtle hover:border-border-default",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "transition-emphasis absolute inset-y-0 left-0 w-1 origin-top bg-brand-primary",
                open ? "scale-y-100" : "scale-y-0",
              )}
            />
            <Heading className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="text-h5 touch-target flex w-full items-center gap-4 px-5 py-4 text-left text-text-primary outline-none tablet:px-6 tablet:py-5"
              >
                <span className="flex-1">{item.question}</span>
                <span
                  className={cn(
                    "transition-emphasis inline-flex size-9 shrink-0 items-center justify-center rounded-pill border",
                    open
                      ? "border-brand-primary bg-brand-primary text-text-primary"
                      : "border-border-default text-text-primary",
                  )}
                >
                  <PlusMinusIcon open={open} className="size-4" />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="text-body panel-open px-5 pb-5 text-text-secondary tablet:px-6 tablet:pb-6"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
