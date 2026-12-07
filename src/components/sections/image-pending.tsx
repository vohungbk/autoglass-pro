import { cn } from "@/lib/cn";

/**
 * Placeholder for an image that is not approved yet (OQ-20). It is decorative and
 * carries no content. Replace it with the approved image when one exists.
 */
export function ImagePending({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-medium bg-background-muted", className)} />;
}
