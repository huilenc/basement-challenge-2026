import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-10-01",
  // Every read goes through Next's data cache, so requests are rare. Skipping
  // Sanity's CDN keeps a refresh from picking up content that is a moment old.
  useCdn: false,
});
