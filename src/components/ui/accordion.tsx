"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { ChevronDownIcon } from "./icons";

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
            className="rounded-small border border-border-default bg-background-card has-[button:focus-visible]:outline-solid has-[button:focus-visible]:outline-[length:var(--focus-ring-width)] has-[button:focus-visible]:outline-offset-[var(--focus-ring-offset)] has-[button:focus-visible]:outline-border-focus"
          >
            <Heading className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="text-label touch-target flex w-full items-center gap-4 p-4 text-left text-text-primary outline-none"
              >
                <span className="flex-1">{item.question}</span>
                <ChevronDownIcon className={cn("transition-feedback shrink-0", open && "rotate-180")} />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className="text-body border-t border-border-subtle p-4 text-text-secondary transition-opacity duration-(--motion-movement) ease-standard starting:opacity-0"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
