import Image from "next/image";
import { ImagePending } from "@/components/sections/image-pending";
import type { ServiceImage } from "@/content/services";

/**
 * Hero image of a service page. Shows the approved image when the content sets one,
 * otherwise the neutral placeholder (OQ-20). Shown from tablet up, like the Homepage hero.
 */
export function ServiceMedia({ image }: { image?: ServiceImage }) {
  if (!image) return <ImagePending className="hidden h-full min-h-[320px] tablet:block" />;
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      preload
      className="hidden h-full min-h-[320px] w-full rounded-medium object-cover tablet:block"
    />
  );
}
