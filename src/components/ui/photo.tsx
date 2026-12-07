import Image from "next/image";
import type { Photo as PhotoData } from "@/content/media";
import { cn } from "@/lib/cn";

type PhotoProps = {
  photo: PhotoData;
  /** Rendered width hints for the responsive image, for example "(width >= 768px) 50vw, 100vw". */
  sizes: string;
  /**
   * Preloads the image with high fetch priority and at higher quality. Use only for the photo in
   * the first screen, which is the LCP element of the page hero.
   */
  priority?: boolean;
  /** Frame classes: size, aspect ratio, radius. The frame clips the image. */
  className?: string;
  /** Classes of the image itself, for example hover zoom or object position. */
  imageClassName?: string;
};

/** A local photo that fills its frame and is cropped to it. */
export function Photo({ photo, sizes, priority = false, className, imageClassName }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-background-dark", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={priority ? 90 : 75}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
