import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/lib/sanity/client";

const builder = createImageUrlBuilder(client);

type ImageSource = Parameters<typeof builder.image>[0];

/**
 * URL builder for a Sanity image. Applies the editor's crop.
 */
export function urlFor(source: ImageSource) {
  return builder.image(source);
}

/**
 * CSS `object-position` that keeps the editor's hotspot in view
 * when the image is cropped to fit its box.
 */
export function hotspotPosition(
  hotspot: { x?: number; y?: number } | null | undefined,
) {
  if (hotspot?.x === undefined || hotspot.y === undefined) return undefined;
  return `${hotspot.x * 100}% ${hotspot.y * 100}%`;
}
