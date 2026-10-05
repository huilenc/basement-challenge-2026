import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: 'niejbmcf',
    dataset: 'production'
  },
  // Hosted at https://basement-challenge-2026.sanity.studio
  studioHost: 'basement-challenge-2026',
  deployment: {
    appId: 'ukx5a7xcgajpz64ywbpsr7sn',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  typegen: {
    // scan the Next.js app for GROQ queries
    path: '../{app,components,lib}/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../sanity.types.ts',
    overloadClientMethods: true,
  },
})
