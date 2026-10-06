import { cache } from "react";
import { sanityFetch } from "@/lib/sanity/fetch";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

/**
 * Site settings for the current request. The root metadata and the
 * site layout both read them, and `cache` keeps that to one fetch.
 */
export const getSiteSettings = cache(() =>
  sanityFetch(SITE_SETTINGS_QUERY, { tags: ["siteSettings"] }),
);
