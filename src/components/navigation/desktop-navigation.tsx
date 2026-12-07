"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon } from "@/components/ui/icons";
import { primaryNav, type PrimaryNavItem } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { currentState } from "@/lib/navigation";

/**
 * Figma "Navigation / Primary item": navy text, light gray hover, 12 px side padding.
 * A straight 2 px bar, 12 px in from each side, sits under the label. It is a pseudo-element with
 * square ends, so the link keeps its own focus ring. On hover it grows from the left.
 */
const linkStyles =
  "text-nav transition-emphasis relative inline-flex min-h-[44px] items-center rounded-pill px-3 hover:bg-background-secondary hover:text-text-link after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:bg-text-link after:transition-[scale] after:duration-(--motion-emphasis) after:ease-entrance";

/** Figma Active state: link-colored text and the full bar. */
const currentStyles = "text-text-link after:scale-x-100";

const idleStyles = "text-text-primary after:scale-x-0 hover:after:scale-x-100";

/** Dropdown link: a cyan bar appears on the left and the label shifts right on hover. */
const panelLinkStyles =
  "text-body-small transition-emphasis relative flex min-h-[40px] items-center rounded-small px-3 py-2 hover:bg-background-secondary hover:text-text-link before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:origin-center before:scale-y-0 before:bg-brand-primary before:transition-[scale] before:duration-(--motion-emphasis) hover:before:scale-y-100 motion-safe:hover:pl-4";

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
      className={cn(linkStyles, current ? currentStyles : idleStyles)}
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
        className={cn(
          "transition-feedback inline-flex size-[44px] items-center justify-center rounded-pill hover:bg-background-secondary hover:text-text-link",
          open ? "bg-background-secondary text-text-link" : "text-text-primary",
        )}
      >
        <ChevronDownIcon className={cn("transition-emphasis", open && "rotate-180")} />
      </button>
      {/* pt-2 keeps the pointer inside the item while it moves from the parent to the panel. */}
      <div id={panelId} hidden={!open} className="absolute top-full left-0 z-10 pt-2">
        <ul
          className={cn(
            "w-72 overflow-hidden rounded-medium border border-border-subtle bg-background-main p-2 shadow-elevated",
            // Cyan top edge. Fades and drops in on open; closing is instant. Stays still with reduced motion.
            "panel-open border-t-2 border-t-brand-primary",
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
                  className={cn(panelLinkStyles, current ? "text-text-link" : "text-text-primary")}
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
