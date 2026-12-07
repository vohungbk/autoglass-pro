"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { SpinnerIcon } from "./icons";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "text";
export type ButtonSize = "sm" | "md";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

const base =
  "group/btn text-button transition-emphasis relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-small border text-center whitespace-nowrap no-underline select-none";

const sizes: Record<ButtonSize, string> = {
  // Figma: Small min height 44 with 8 px horizontal padding, Medium min height 48 with 12 px.
  sm: "min-h-[44px] px-2",
  md: "min-h-[48px] px-3",
};

// Hover and keyboard focus: a darker fill wipes in from the left edge and the text turns to
// match it. On a dark surface the fill is light instead. Ghost and text buttons keep a plain tint.
const onDark = "in-data-[surface=dark]:hover:text-text-primary in-data-[surface=dark]:focus-visible:text-text-primary";
const variants: Record<ButtonVariant, string> = {
  primary: `border-brand-secondary bg-brand-primary text-text-primary hover:border-midnight-navy hover:text-text-inverse focus-visible:text-text-inverse active:bg-brand-primary-active ${onDark}`,
  secondary: `border-transparent bg-brand-secondary text-text-inverse active:bg-brand-dark-surface in-data-[surface=dark]:hover:text-text-primary in-data-[surface=dark]:focus-visible:text-text-primary`,
  outline: `border-border-strong bg-background-main text-text-primary hover:border-midnight-navy hover:text-text-inverse focus-visible:text-text-inverse active:bg-background-muted ${onDark}`,
  ghost:
    "border-transparent bg-transparent text-text-primary hover:bg-background-secondary active:bg-background-muted",
  text: "border-transparent bg-transparent text-text-link hover:bg-background-secondary active:bg-background-muted",
};

const fills: Partial<Record<ButtonVariant, string>> = {
  primary: "bg-midnight-navy in-data-[surface=dark]:bg-background-main",
  secondary: "bg-midnight-navy in-data-[surface=dark]:bg-brand-primary",
  outline: "bg-midnight-navy in-data-[surface=dark]:bg-background-main",
};

/** The wipe layer behind the label. Instant with reduced motion, since the duration token is 0. */
function Fill({ variant }: { variant: ButtonVariant }) {
  const fill = fills[variant];
  if (!fill) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 transition-[scale] duration-(--motion-emphasis) ease-entrance group-hover/btn:scale-x-100 group-focus-visible/btn:scale-x-100",
        fill,
      )}
    />
  );
}

/** Largest pull toward the pointer, in pixels. */
const PULL_X = 8;
const PULL_Y = 5;

function canPull(): boolean {
  return window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
}

/**
 * Magnetic hover: the button leans a few pixels toward the pointer while it is over the button
 * and returns when the pointer leaves. Only for a fine pointer and without a reduced motion preference.
 */
const magnetic = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !canPull()) return;
    const target = event.currentTarget;
    const box = target.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
    target.style.translate = `${(x * PULL_X).toFixed(1)}px ${(y * PULL_Y).toFixed(1)}px`;
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.translate = "";
  },
};

const disabledStyles =
  "pointer-events-none border-transparent bg-background-muted text-text-disabled";

function styles(
  variant: ButtonVariant,
  size: ButtonSize,
  disabled: boolean,
  className?: string,
) {
  return cn(
    base,
    sizes[size],
    disabled ? disabledStyles : variants[variant],
    className,
  );
}

export type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    /** Shows the loading label and blocks repeat activation. Width is preserved. */
    loading?: boolean;
    /** Text shown while loading, for example "Sending request...". */
    loadingLabel?: string;
  };

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  loadingLabel = "Loading",
  className,
  children,
  disabled,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled);
  return (
    <button
      type={type}
      className={styles(variant, size, isDisabled && !loading, className)}
      disabled={isDisabled && !loading}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? (event) => event.preventDefault() : onClick}
      {...(isDisabled || loading ? {} : magnetic)}
      {...rest}
    >
      {isDisabled || loading ? null : <Fill variant={variant} />}
      {/* Both labels share one grid cell so the button keeps the wider width. */}
      <span className="inline-grid items-center justify-items-center">
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex items-center gap-2",
            loading && "invisible",
          )}
        >
          {children}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex items-center gap-2",
            !loading && "invisible",
          )}
          aria-hidden={!loading}
        >
          <SpinnerIcon />
          {loadingLabel}
        </span>
      </span>
      {loading ? (
        <span role="status" className="sr-only">
          {loadingLabel}
        </span>
      ) : null}
    </button>
  );
}

export type ButtonLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

/** A link that looks like a button. Uses next/link for internal paths. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const classes = styles(variant, size, false, className);
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={classes} {...magnetic} {...rest}>
        <Fill variant={variant} />
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...magnetic} {...rest}>
      <Fill variant={variant} />
      {children}
    </a>
  );
}
