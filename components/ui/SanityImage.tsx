"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import { hotspotPosition, urlFor } from "@/lib/sanity/image";

type SanityImageSource = Parameters<typeof urlFor>[0] & {
  alt: string | null;
  lqip: string | null;
  hotspot?: { x?: number; y?: number } | null;
};

type SanityImageProps = Omit<ImageProps, "src" | "alt" | "loader"> & {
  image: SanityImageSource;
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
 * requested width, with the editor's crop, hotspot, alt text and blur preview.
 */
export function SanityImage({
  image,
  style,
  ...props
}: SanityImageProps) {
  return (
    <Image
      {...props}
      loader={sanityLoader}
      src={urlFor(image).url()}
      alt={image.alt ?? ""}
      placeholder={image.lqip ? "blur" : "empty"}
      blurDataURL={image.lqip ?? undefined}
      style={{ objectPosition: hotspotPosition(image.hotspot), ...style }}
    />
  );
}
