import { cache } from "react";
import { client } from "@/lib/sanity/client";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

/**
 * Site settings for the current request. The root metadata and the
 * site layout both read them, and `cache` keeps that to one fetch.
 */
export const getSiteSettings = cache(() => client.fetch(SITE_SETTINGS_QUERY));
