import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const url = await getSiteUrl();

  return {
    // The type-kit page is a reference for developers, not content.
    rules: { userAgent: "*", allow: "/", disallow: ["/typekit", "/api/"] },
    sitemap: `${url}/sitemap.xml`,
  };
}
