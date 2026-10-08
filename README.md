# Basement Challenge 2026

- Site: https://basement-challenge-2026-murex.vercel.app
- CMS: https://basement-challenge-2026.sanity.studio

Stack: Next.js (App Router), TypeScript, Tailwind CSS, Motion and Sanity.

## Features

**From the design**
- Blog page: hero, featured post, category filters, post grid and "load more".
- Post page: rich body (headings, links, images with captions, pull quotes), previous and next post, related posts.
- Header with a mobile menu, and footer.
- Desktop and mobile follow the two Figma frames, with responsiveness covering every width in between.

**Beyond the design**
- A [`/not-found`](https://basement-challenge-2026-murex.vercel.app/blog/not-found) page for any missing post or unknown address, inside the site's header and footer, with its text from Sanity.
- For the posts grid, the chosen category lives in the address (`/blog?category=branding`), so a filtered view can be shared, reloaded and undone with the back button.
- Reading progress bar on posts, made with CSS.
- Related posts can be scrolled by dragging them with the mouse.
- Interactions, all made with Motion/CSS:
  - An animated icon and opening for the mobile menu.
  - Cards that enter and rearrange/vanish when filtering.
  - Card borders hover effect inspired by the liquid glass effect on iPhone's icons, but here, the light moves through the border following the cursor.
  - A glow that warps around on main buttons, like "Load More" and "Contact us", on hover.
  - A hero glow that gives off small waves, mimicking the actual sun's radiance.
  - A footer wordmark and "404" on the not-found page that show up through a television static effect
  - A posts section that changes its theme as it is scrolled into focus to match the Figma design.
- [`/typekit`](https://basement-challenge-2026-murex.vercel.app/typekit): every text style of the design with its specification.

**Content**
- Everything is edited in Sanity: posts, authors, categories, navigation, footer, logo, favicon, sharing image, site name and address, language, not-found page text, and every label, including the ones only a screen reader announces.
- A published change reaches the site in a few seconds, after a reload.

**Search engines and agents**
- Canonical addresses, link previews, structured data (JSON-LD), `sitemap.xml`, `robots.txt` and an RSS feed.
- [`/llms.txt`](https://basement-challenge-2026-murex.vercel.app/llms.txt) and [`/llms-full.txt`](https://basement-challenge-2026-murex.vercel.app/llms-full.txt): the blog as Markdown and plain text for AI agents.

**Accessibility**
- Fully navigable using only the keyboard, with a skip link, one visible focus ring, managed focus after "load more" and when the menu closes, and reduced motion respected.

**Quality**
- Playwright tests, and GitHub Actions running lint, a type check, Lighthouse and the tests on every preview and on production.

## Running it

```bash
npm install
npm run dev
```

It needs a `.env.local` with `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`, and `SANITY_REVALIDATE_SECRET` for the webhook. The Studio lives in `studio/` (`npm install`, then `npm run dev`). After a schema or query change, `npm run typegen` in `studio/` regenerates the types.

## Technical decisions

### Rendering

**Static pages, regenerated when content changes (SSG with on-demand revalidation).**
Every page is built ahead of time and served as ready-made HTML. When a change is made and published in Sanity, a signed webhook calls `/api/revalidate`, which regenerates the pages that read that type of document. As a safety net, content is also re-fetched at most every 60 seconds.

##### Why SSG?

- *Server rendering on each request (SSR)* would always be fresh, but every visit would wait for Sanity. A blog is the same for every visitor, so that would imply unnecessary wait.
- *Rendering in the browser (CSR)* would send an empty page and fetch the content with JavaScript: it'd ship the Sanity client, be slower to show and be worse for search engines.
- *A live connection to Sanity* would show edits without a reload, but it also would ship the Sanity client and keep a connection open for a benefit only editors see, so that was overkill.

Static HTML is the fastest option and the best for search engines. Its one weakness is stale content, which the webhook removes. The only cost is that an open tab needs a reload to show an edit.

**Server components by default, client components only as small leaves.**
Pages, layout, cards and the post body run on the server, with no JavaScript of their own. Only what really needs the browser is a client component: the menu, the post explorer, images, and the animated stuff. The alternative, marking whole pages as client components, would make performance worse.

**Filtering and "load more" run in the browser, over posts the page already has.**
The alternative was one request per filter, to the server or to Sanity. With a blog of this size, sending the list once makes filtering instant and keeps the page static.

**The chosen category is read from the address without Next's router.**
It is written with the browser's history API and read with `useSyncExternalStore` to avoid making the blog page render on each request and lose the static page.

**The not-found page is a catch-all route inside the site's layout.**
Calling notFound() from that route, instead of relying on Next's default for unknown addresses, lets the 404 page keep the header and footer.

### Content

**Two single documents hold everything that is not a post.**
In Sanity, "Blog page" and "Site settings" carry headings, labels, navigation, footer, logo, favicon, language and not-found text. Text no one actually sees, such as the skip link and the names screen readers announce, is content too.

**Queries are typed with Sanity TypeGen**, and CI fails if the generated types are out of date, so they can't drift from the schema.

**Posts are identified by their slug in the browser, not by their id.** The whole list is sent for filtering, and ids are long random strings.

**Content is read from Sanity's live API, not its CDN.** The webhook already says when content changed, and using the CDN could lag a few seconds behind, which would regenerate a page with the old content.

### Styling and components

**Design tokens in Tailwind's theme, with a dark and a light theme applied per section.** A component reads one token and gets the right color wherever it sits, so nothing is written twice for dark and light.

**One `Text` component for all typography**, with the visual style (`variant`) and the HTML element (`as`) chosen separately, so a heading can look like any style without breaking the page outline.

**Button styles are a function that returns classes, not a component.** The same look applies to a link, a button or a decorative span, without wrapping one element in another.

### Images

**`next/image` with a loader that points at Sanity's image CDN.** Sanity already resizes and picks the best format, so Next.js doesn't process them again. A plain `<img>` would be simpler but it'd lose responsive sizes, lazy loading and the reserved space that prevents layout jumps while images load.

**Only the first image on a page has a blur preview.** It is a tiny 16 px version of the image. Adding one to every image would have made the HTML heavier and the page slower to show.

### Animation

**Motion instead of GSAP.** Motion fits this project better because of elements entering and leaving, layout changes and gestures written in the component itself. GSAP is better for timelines and scroll sequences, which I didn't use here.

**CSS whenever it's enough, Motion for everything else.** Hover and focus states, the reading progress bar and the posts section's theme change are CSS. They work before any JavaScript lands and add no weight. Motion handles the rest.

**Motion loads after the page is shown.** It loads on the visitor's first interaction, or two seconds after the page loads. Loading it up front cost four Lighthouse points. This way it costs one.

**The posts section changes theme with CSS only.** A first version used JavaScript, but the server had to send one theme and the browser corrected it, which flashed on every reload. CSS knows the scroll position before the first paint. Browsers that don't support this show the section light, as in the Figma.

**The reading progress bar is CSS only too** since a library or a scroll listener would add JavaScript for the same result.

**Related posts are dragged on top of a normal scroll box**, not a JavaScript carousel. This way touch, the mouse wheel and the keyboard keep working, even without JavaScript.

**Television static and the glow/warp are SVG filters**, since a canvas or a shader would be much more code for effects that last two seconds.

**Looping animations only move transforms and opacity**, which the browser animates cheaply. A previous version I tried on the hero redrew a large area and dropped the page to 7 frames per second.

**No loading screen.** Pages are static, so a loading screen would almost never show.

### Accessibility

**Each card has one link on its title and it's stretched to cover the whole card.** Wrapping the card in a link would make a screen reader read its whole content as the link's name.

**One focus ring for the whole site, in the text color of its section**, so it's visible on dark and light backgrounds.

**After "load more", focus moves to the first new post.** Otherwise, focus would jump back to the top of the page when the button disappears.

**Reduced motion is respected** for visitors who ask for it. Looping animations stay still and the static effect is skipped.

### Search engines and agents

**The site's address is a field in Sanity.** Canonical links, the sitemap, the feed and the structured data all use it, so changing the domain is an edit in the Studio and not a deploy.

**The blog's canonical address is always `/blog`.** Filtering only hides posts that are already on the page, so every filtered view is the same page.

**`llms.txt` and `llms-full.txt` for AI agents.** The first is an index of the posts in Markdown and the second has every post as plain text, so an agent can read the whole blog in one request. Both are built ahead of time and update with the same webhook as the pages.

### Testing and CI

**End-to-end tests with Playwright, no unit tests.** The site has almost no logic of its own to test. The tests cover keyboard navigation, horizontal overflow at twelve screen widths, and the category filter in the address.

**Lighthouse runs in CI on every preview and on production**, on mobile and desktop, so a drop in any score fails the check.

## Performance

Lighthouse on production, mobile:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/blog` | 94 | 100 | 100 | 100 |
| `/blog/creating-daylight-the-devex` | 97 | 100 | 100 | 100 |

On desktop all four are 100.

**What keeps the score up.**
- Motion loads after the page is shown, which saved four points.
- The HTML is small enough (about 14kB) to arrive in the server's first response.
- Sanity's client code is never sent to the browser.
- The first image of a page is preloaded, and the rest load lazily.

**What was tried and rejected.**
- *Inlining the CSS* to remove a render-blocking request. It scored 2 points lower because the HTML got too big.
- *Loading no Motion code at first.* It'd win one or two points but make the animated components much more fragile.
- *`memo`, `useMemo` and `useCallback`*: nothing re-renders often enough for them to matter, and they do not change what Lighthouse measures.

## Trade-offs

- Filtering works over the 100 newest posts, all sent with the page. A much larger blog would need server-side paging.
- An edit in Sanity needs a page reload to show in an open tab. It is the price of static pages.
- Both the footer wordmark and the "404" stay hidden until Motion loads, so they do not appear if JavaScript fails. Nothing a visitor needs to read is animated this way.
- The reading progress bar and the posts section's theme change need a recent CSS feature. Browsers without it show no progress bar and only the light section.
- The button glow/warp and the static were tested in Chromium only.
- Not everything is in Sanity: arrows, the menu icon, animation timings, routes and quotation marks are in the code since they are not content.

## Caveats

Decisions I made where the Figma was unclear or had to change:

- Layout measurements in the Figma are not standardized. I used the blog frame's container (1436px wide, 32px side margins, 12px on phones) and Tailwind's spacing scale.
- The not-found page is not in the Figma. I built it with the design's own type styles and buttons.
- The mobile menu has no frame in the Figma. It reuses the navbar's surface and lists the same links and button.
- The Figma button has a glow and no hover state, so the glow/warp became the hover state.
- The hero glow is centered, even though in the Figma it sits 37px to the left.
- On mobile the footer wordmark fits the screen. In the Figma it's cut off at the right edge.
- Small grey text on black is #767676 instead of the #666666 from the Figma to reach a 4.5:1 contrast ratio.
- Footer links on mobile are 24px tall instead of 20px from Figma, to meet the minimum touch target.
- I removed two duplicated sentences from the Figma body of "Creating Daylight - The Devex". It can be undone in the CMS.
- Three posts have no image in the Figma, so I reused images from the posts that do.
- Only "Creating Daylight - The Devex" has a full body and an excerpt, as in the Figma. A post without an excerpt uses the site's description in search results and link previews.
