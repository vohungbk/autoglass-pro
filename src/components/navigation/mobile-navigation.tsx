"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { ChevronDownIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { primaryNav, quoteCta, type NavLink } from "@/content/navigation";
import { contact } from "@/content/site";
import { cn } from "@/lib/cn";
import { currentState, MAIN_CONTENT_ID } from "@/lib/navigation";

/** Same value as `--breakpoint-desktop`. The drawer is not used from this width. */
const DESKTOP_QUERY = "(width >= 75rem)";

const rowStyles =
  "text-nav transition-feedback flex min-h-[48px] w-full items-center rounded-small px-3 text-left hover:bg-brand-secondary";

const subLinkStyles =
  "text-body transition-feedback flex min-h-[44px] w-full items-center rounded-small py-2 pr-3 pl-6 hover:bg-brand-secondary";

/**
 * Mobile and tablet navigation (below 1200px): a menu button and a right-side modal drawer (IA-23, option A).
 * Uses the native modal <dialog>: the page behind is inert, focus stays inside, and Esc closes it.
 * The page behind does not scroll while the drawer is open.
 */
export function MobileNavigation({ className }: { className?: string }) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navigatedRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const dialogId = useId();
  const titleId = useId();

  // Scroll lock, and close the drawer if the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const desktop = window.matchMedia(DESKTOP_QUERY);
    function onChange() {
      if (desktop.matches) dialogRef.current?.close();
    }
    desktop.addEventListener("change", onChange);

    return () => {
      root.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  function openMenu() {
    navigatedRef.current = false;
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  // Runs for every way of closing: close button, Esc, backdrop, link choice.
  function onClose() {
    setOpen(false);
    setExpanded(null);
    if (navigatedRef.current) {
      navigatedRef.current = false;
      document.getElementById(MAIN_CONTENT_ID)?.focus();
    } else {
      buttonRef.current?.focus();
    }
  }

  function onNavigate() {
    navigatedRef.current = true;
    closeMenu();
  }

  // The drawer fills the whole <dialog> box, so a click whose target is the dialog itself is on the backdrop.
  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) closeMenu();
  }

  return (
    <div className={className}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={openMenu}
        className="text-nav transition-feedback inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-small px-2 text-text-inverse hover:text-brand-primary"
      >
        <MenuIcon />
        <span className="sr-only tablet:not-sr-only">Menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        data-surface="dark"
        onClose={onClose}
        onClick={onDialogClick}
        className={cn(
          "fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(24rem,calc(100%-3rem))] max-w-none border-0 p-0",
          "bg-background-dark text-text-inverse shadow-elevated backdrop:bg-midnight-navy/70",
          // Slide in from the right with the approved movement token. Reduced motion sets it to 0 ms.
          "translate-x-full open:translate-x-0 starting:open:translate-x-full",
          "transition-[translate,display,overlay] transition-discrete duration-(--motion-movement) ease-standard",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex min-h-16 items-center justify-between border-b border-brand-secondary px-5">
            <h2 id={titleId} className="text-h5">
              Menu
            </h2>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="transition-feedback inline-flex size-[44px] items-center justify-center rounded-small text-text-inverse hover:text-brand-primary"
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => {
                const current = currentState(pathname, item.href);
                if (!item.children) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current}
                        onClick={onNavigate}
                        className={cn(rowStyles, current ? "text-brand-primary" : "text-text-inverse")}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const isExpanded = expanded === item.href;
                const groupId = `${dialogId}-${item.href.slice(1)}`;
                const links: ReadonlyArray<NavLink> = [item.children.overview, ...item.children.links];
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={groupId}
                      onClick={() => setExpanded(isExpanded ? null : item.href)}
                      className={cn(rowStyles, "justify-between", current ? "text-brand-primary" : "text-text-inverse")}
                    >
                      {item.label}
                      <ChevronDownIcon className={cn("transition-feedback", isExpanded && "rotate-180")} />
                    </button>
                    <ul
                      id={groupId}
                      hidden={!isExpanded}
                      className="flex flex-col gap-1 pt-1 pb-2 transition-opacity duration-(--motion-movement) ease-standard starting:opacity-0"
                    >
                      {links.map((link) => {
                        const linkCurrent = pathname === link.href ? "page" : undefined;
                        return (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              aria-current={linkCurrent}
                              onClick={onNavigate}
                              className={cn(subLinkStyles, linkCurrent ? "text-brand-primary" : "text-text-inverse")}
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 border-t border-brand-secondary px-5 py-5">
            <ButtonLink href={quoteCta.href} onClick={onNavigate} className="w-full">
              {quoteCta.label}
            </ButtonLink>
            <a
              href={contact.phoneHref}
              aria-label={`Call ${contact.phoneDisplay}`}
              className="text-nav transition-feedback inline-flex min-h-[44px] items-center justify-center gap-2 rounded-small text-text-inverse hover:text-brand-primary"
            >
              <PhoneIcon />
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
