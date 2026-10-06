"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import { hotspotPosition, urlFor } from "@/lib/sanity/image";

type SanityImageSource = Parameters<typeof urlFor>[0] & {
  alt: string | null;
  hotspot?: { x?: number; y?: number } | null;
};

type SanityImageProps = Omit<ImageProps, "src" | "alt" | "loader"> & {
  image: SanityImageSource;
  /** Data URL from `blurPreview`, blurred behind the image until it loads. */
  preview?: string;
};

// Sanity's image CDN resizes and re-encodes, so Next's optimizer is skipped.
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
};

/**
 * `next/image` for a Sanity image field: served from Sanity's CDN at the
 * requested width, with the editor's crop, hotspot, alt text and,
 * for the image a page opens with, a blur preview.
 */
export function SanityImage({
  image,
  preview,
  style,
  ...props
}: SanityImageProps) {
  return (
    <Image
      // A preloaded image is usually cached on a revisit. Decoding it in step with the
      // first paint shows it at once, where the default would flash the preview first.
      decoding={props.preload ? "sync" : undefined}
      {...props}
      loader={sanityLoader}
      src={urlFor(image).url()}
      alt={image.alt ?? ""}
      placeholder={preview ? "blur" : "empty"}
      blurDataURL={preview}
      style={{ objectPosition: hotspotPosition(image.hotspot), ...style }}
    />
  );
}
