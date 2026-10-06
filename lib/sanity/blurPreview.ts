import { urlFor } from "@/lib/sanity/image";

type ImageSource = Parameters<typeof urlFor>[0];

const PREVIEW_WIDTH = 16;

/**
 * A tiny version of a Sanity image as a data URL, to blur behind the image
 * while it loads. It weighs about 0.2 kB, where Sanity's stored preview
 * (`metadata.lqip`) weighs about 1.4 kB. Runs on the server and is cached,
 * because an asset URL never changes its content.
 */
export async function blurPreview(image: ImageSource) {
  const url = urlFor(image).width(PREVIEW_WIDTH).format("webp").quality(30).url();

  try {
    const response = await fetch(url, { cache: "force-cache" });
    if (!response.ok) return undefined;

    const bytes = Buffer.from(await response.arrayBuffer());
    return `data:image/webp;base64,${bytes.toString("base64")}`;
  } catch {
    // The image still loads without its preview.
    return undefined;
  }
}
