"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon } from "@/components/ui/icons";
import { primaryNav, type PrimaryNavItem } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { currentState } from "@/lib/navigation";

const linkStyles =
  "text-nav transition-feedback inline-flex min-h-[44px] items-center rounded-small border-b-2 px-2 text-text-inverse hover:text-brand-primary";

const panelLinkStyles =
  "text-body-small transition-feedback flex min-h-[40px] items-center rounded-small px-3 py-2 hover:bg-brand-secondary";

/** Primary navigation for desktop widths (1200px and up). */
export function DesktopNavigation({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-1">
        {primaryNav.map((item) =>
          item.children ? (
            <DropdownItem key={item.href} item={item} pathname={pathname} />
          ) : (
            <li key={item.href}>
              <NavItemLink href={item.href} label={item.label} pathname={pathname} />
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

function NavItemLink({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const current = currentState(pathname, href);
  return (
    <Link
      href={href}
      aria-current={current}
      className={cn(linkStyles, current ? "border-brand-primary" : "border-transparent")}
    >
      {label}
    </Link>
  );
}

/**
 * Dropdown parent (IA-07): a link to the overview page plus a separate toggle button.
 * Opens on toggle, or on mouse hover. Closes on Esc (focus returns to the toggle),
 * on mouse leave, when focus leaves it, on an outside tap, and after a link is chosen.
 */
function DropdownItem({ item, pathname }: { item: PrimaryNavItem; pathname: string }) {
  // "hover" opens and closes with the mouse. "pinned" was opened with the toggle.
  const [state, setState] = useState<"closed" | "hover" | "pinned">("closed");
  const open = state !== "closed";
  const close = () => setState("closed");
  const rootRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const children = item.children;

  // Close on a tap or click outside (touch devices with a wide viewport, FR-GLOBAL-009).
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setState("closed");
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  if (!children) return null;

  function onKeyDown(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      close();
      toggleRef.current?.focus();
    }
  }

  function onBlur(event: FocusEvent<HTMLLIElement>) {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) close();
  }

  const links = [children.overview, ...children.links];

  return (
    <li
      ref={rootRef}
      className="relative flex items-center"
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && state === "closed") setState("hover");
      }}
      onPointerLeave={(event) => event.pointerType === "mouse" && close()}
    >
      <NavItemLink href={item.href} label={item.label} pathname={pathname} />
      <button
        ref={toggleRef}
        type="button"
        aria-label={children.toggleLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setState(state === "pinned" ? "closed" : "pinned")}
        className="transition-feedback inline-flex size-[44px] items-center justify-center rounded-small text-text-inverse hover:text-brand-primary"
      >
        <ChevronDownIcon className={cn("transition-feedback", open && "rotate-180")} />
      </button>
      {/* pt-2 keeps the pointer inside the item while it moves from the parent to the panel. */}
      <div id={panelId} hidden={!open} className="absolute top-full left-0 z-10 pt-2">
        <ul
          className={cn(
            "w-72 rounded-medium border border-brand-secondary bg-background-dark p-2 shadow-elevated",
            // Fades in on open. Closing is instant. Reduced motion sets the duration to 0 ms.
            "transition-[opacity,translate] duration-(--motion-movement) ease-standard starting:opacity-0 motion-safe:starting:-translate-y-1",
          )}
        >
          {links.map((link) => {
            const current = pathname === link.href ? "page" : undefined;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current}
                  onClick={close}
                  className={cn(panelLinkStyles, current ? "text-brand-primary" : "text-text-inverse")}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
