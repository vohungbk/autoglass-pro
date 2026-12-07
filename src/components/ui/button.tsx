"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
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
  "text-button transition-feedback inline-flex items-center justify-center gap-2 rounded-small border text-center whitespace-nowrap no-underline select-none";

const sizes: Record<ButtonSize, string> = {
  // Figma: Small min height 44 with 8 px horizontal padding, Medium min height 48 with 12 px.
  sm: "min-h-[44px] px-2",
  md: "min-h-[48px] px-3",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-brand-secondary bg-brand-primary text-text-primary hover:bg-brand-primary-hover active:bg-brand-primary-active",
  secondary:
    "border-transparent bg-brand-secondary text-text-inverse hover:bg-brand-secondary active:bg-brand-dark-surface",
  outline:
    "border-border-strong bg-background-main text-text-primary hover:bg-background-secondary active:bg-background-muted",
  ghost:
    "border-transparent bg-transparent text-text-primary hover:bg-background-secondary active:bg-background-muted",
  text: "border-transparent bg-transparent text-text-link hover:bg-background-secondary active:bg-background-muted",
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
      {...rest}
    >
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
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
