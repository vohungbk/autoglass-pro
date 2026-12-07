"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Name of the registered GSAP ease that mirrors the `--ease-standard` token. */
export const EASE_STANDARD = "ag-standard";

/** Cubic-bezier control points of `--ease-standard` in globals.css. Keep both in sync. */
const EASE_STANDARD_BEZIER = "0,0,0.58,1";

/** Name of the registered GSAP ease that mirrors the `--ease-entrance` token. */
export const EASE_ENTRANCE = "ag-entrance";

/** Cubic-bezier control points of `--ease-entrance` in globals.css. Keep both in sync. */
const EASE_ENTRANCE_BEZIER = "0.16,1,0.3,1";

let registered = false;

/**
 * Registers GSAP plugins and the project ease once per browser session.
 * Safe to call many times. Does nothing on the server.
 */
export function registerGsap(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create(EASE_STANDARD, EASE_STANDARD_BEZIER);
  CustomEase.create(EASE_ENTRANCE, EASE_ENTRANCE_BEZIER);
  registered = true;
}

export { gsap, ScrollTrigger };
