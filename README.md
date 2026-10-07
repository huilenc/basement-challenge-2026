# basement. blog

A blog built from the Figma design of basement.studio's Frontend Dev Challenge, with every piece of content served from Sanity.

- Site: https://basement-challenge-2026-murex.vercel.app
- CMS: https://basement-challenge-2026.sanity.studio

Stack: Next.js (App Router), TypeScript, Tailwind CSS, Motion and Sanity.

## Features

**Pages and routes**
- `/blog`: hero with heading, featured post, category filters, post grid and "load more".
- `/blog/[slug]`: back link, title and intro, date, authors and categories, cover image, body, previous and next post, related posts.
- Not-found page for a missing post or any unknown address, inside the site's header and footer, answering with a 404 status.
- `/typekit`: every text style of the design, with its specification.
- `/` redirects to `/blog`.
- `/api/revalidate`: the endpoint Sanity calls when content changes.
- `/robots.txt`, `/sitemap.xml`, `/feed.xml`, `/llms.txt` and `/llms-full.txt`, all generated from Sanity.

**Layout**
- Sticky, translucent header: logo, navigation with the current page marked, and a call-to-action button.
- Mobile menu below 1024 px, with the same links and button.
- Footer: link columns, the large dimmed wordmark, copyright line, and a note with a badge.
- Desktop and mobile layouts follow the two Figma frames, with tablet widths worked out in between.

**Blog page**
- Featured post picked by an editor, falling back to the newest post when none is picked.
- Category filters that work in the browser over the posts already loaded, with no extra request.
- The chosen category is kept in the address (`/blog?category=branding`), so a filtered view can be shared, reloaded and undone with the back button.
- Grid of one, two or three columns by screen width. Cards in the first row show their cover image, however many columns that row has.
- "Load more" in pages whose size is set in Sanity.
- The whole card is clickable through a single link, its title.

**Post page**
- Rich body from Portable Text: headings, paragraphs, links, images with captions, and pull quotes with attribution.
- Previous and next post, in the same order as the blog.
- Related posts that share a category: a row that scrolls sideways and fades at the edge on desktop, a stack on phones.
- Reading progress bar along the top of the window, drawn with CSS alone.
- Page title and description for search engines taken from the post.
- A link preview for social networks and chats: the post's cover, title and excerpt. Other pages use the sharing image from Site settings.

**Search engines and agents**
- Every page states its one canonical address, so a filtered blog (`/blog?category=…`) is not indexed as a separate page.
- Page titles follow one pattern, "Post title | site name", with the site name from Sanity.
- Link previews carry the address, site name, language, and for a post its publish and update dates, authors and categories.
- Structured data (JSON-LD): `Blog` on the blog page, and `BlogPosting` on each post with headline, dates, authors, cover and publisher.
- `sitemap.xml` lists the blog and every post with its last change. `robots.txt` points to it and keeps `/typekit` and `/api/` out.
- RSS feed at `/feed.xml`, announced in the head of every page.
- `/llms.txt`: an index of the blog in Markdown for AI agents, one linked line per post. `/llms-full.txt`: every post as plain text in one file.
- The not-found page asks not to be indexed.

**Content in Sanity**
- Documents: post, author and category.
- Blog page (single document): hero heading, featured post, posts heading, posts per page, and every label on the blog and post pages (filters, buttons, "go back", previous, next, related).
- Site settings (single document): site name and public address, site title and description, language, sharing image, favicon, logo with alternative text, navigation, header button, footer columns, wordmark, copyright, note and badge, not-found code and copy, and interface labels (skip link, navigation name, menu button, new-tab notice).
- Line breaks typed by an editor in a title are kept on the page.
- The site's language is a setting: it sets the page language for browsers and screen readers, and how dates are written.
- Links accept internal paths, full URLs and `mailto:`, checked in the Studio. External links open in a new tab and say so to screen readers.
- Studio hosted at its own address, with single documents pinned in the sidebar, fields grouped in tabs, and a description on every field that needs one.
- Queries are typed end to end with Sanity TypeGen.

**Publishing**
- Pages are generated ahead of time and served as static HTML.
- A signed Sanity webhook refreshes the pages that read the changed document type, so an edit shows a few seconds after publishing.
- As a safety net, content is re-fetched at most every 60 seconds.

**Images**
- Served from Sanity's image CDN at the size the layout needs, in a modern format, through `next/image`.
- The editor's crop and hotspot are respected.
- The image a page opens with has a tiny blur preview and loads first. Images further down load lazily.

**Design system**
- Design tokens for color, type and spacing in Tailwind's theme, with a dark and a light theme applied per section.
- `Text`: one component for all typography, with the visual style and the HTML element chosen separately.
- `Container`, `Tag`, `SiteLink`, `SanityImage`, `ArrowIcon`, `CardCta`, `GlassCard`, `Reveal`.
- Button styles (`buttonStyles`) that work on a link or a button: main dark and light, a main one that follows the theme of its section, secondary orange, light and grey.

**Interactions**
- Mobile menu that slides and fades open and closed, with an icon whose three lines fold into a cross.
- Filtering and "load more": cards fade and rise in one after another, fade out, and slide to their new place.
- Card borders catch the light on the side facing the mouse, and the light travels along the edge as the mouse moves.
- Main buttons: the glow of the Figma button appears on hover and keeps rippling while the hover lasts. They shrink slightly when pressed.
- "Load more" follows its section: the light button of the Figma while the section is dark, the dark one while it is light, changing color with the section.
- Card buttons, and the previous and next links of a post, slide an arrow out when hovered or focused. The "go back" arrow slides left.
- The hero glow gives off slow waves of light, like a low sun.
- Related posts can be grabbed and thrown with the mouse: the row keeps gliding after release and slows to a stop at its ends. Touch, the wheel and the keyboard scroll it as usual.
- The footer wordmark tunes in through television static when it scrolls into view.
- The posts section is dark while the visitor is elsewhere on the page and fades to light while it holds the middle of the window, then back to dark once the footer takes over.
- A line under the active category filter slides to the next one and takes its width.
- The not-found page has a huge "404" behind its text that tunes in the same way. Its footer wordmark stays plain there, so the page has one such effect and not two.
- Every animation holds still, or becomes a plain fade, when the visitor asks for reduced motion.

**Accessibility**
- Every page works with the keyboard alone.
- "Skip to content" link as the first stop.
- One visible focus ring across the site, in the text color of the section it is in, drawn around the whole card on cards.
- After "load more", focus moves to the first new post. When the menu closes with Escape, focus returns to its button.
- The menu also closes on a click outside and when a link is followed.
- Filters announce which one is pressed. The menu button announces whether it is open.
- Landmarks and navigation regions have names, and headings follow one outline per page.
- Decorative images and icons are hidden from screen readers.
- Grey text on black was raised to a 4.5:1 contrast ratio, and footer links on phones to a 24 px touch target.

**Performance**
- Lighthouse on mobile, local production build: performance 96 on the blog and 95 on a post, with 100 for accessibility, best practices and SEO.
- Motion's animation engine loads after the first paint.
- The Sanity client is not shipped to the browser.
- The first response is kept small enough to fit in the server's first round of packets.
- Continuous animations move only transforms and opacity.

**Quality**
- GitHub Actions: lint and a check that the generated Sanity types are up to date on every push; Lighthouse and Playwright against each Vercel preview; Lighthouse against production with thresholds on all four categories.
- Playwright tests: the skip link, the mobile menu by keyboard, category filters in the address (reload, back button, unknown category), and no sideways overflow on the blog and a post at twelve widths.

## Running it

```bash
npm install
npm run dev
```

It needs a `.env.local` with `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`, and `SANITY_REVALIDATE_SECRET` for the webhook. The Studio lives in `studio/` (`npm install`, then `npm run dev`). After a schema or query change, `npm run typegen` in `studio/` regenerates the types.

## Technical Decisions

**Rendering**
- Pages are static and refresh when content changes. A Sanity webhook calls `/api/revalidate`, which refreshes every page that reads the changed document type, so an edit shows on the next visit. As a safety net, content is also re-fetched at most every 60 seconds. A blog is the same for every visitor, so serving ready-made HTML is the fastest option and the best one for search engines. Rendering on each request, or a live connection to Sanity, would cost speed and ship the Sanity client to the browser.
- The webhook is signed with a shared secret and refreshes by document type, not by page. Fewer moving parts, and a change to a category or to Site settings reaches every page that shows it.
- Reads skip Sanity's CDN. The webhook already says when content changed, and the CDN can lag a few seconds behind, which would refresh a page with the old content.
- Components run on the server unless they need the browser. The client components are small leaves: the menu, the post explorer, the active nav link, the labels and Motion providers, links that read a label, the image, and the animated pieces. Everything else, pages included, ships no JavaScript of its own.
- Category filtering and "load more" run in the browser over posts the server already sent. It is instant and needs no request. See Trade-offs for its limit.
- The chosen category is written to the address with the browser's history API and read back with `useSyncExternalStore`. Reading it on the server, or with `useSearchParams`, would stop the blog page from being static.
- The not-found page is reached through a catch-all route inside the site's layout. Next's default for unknown addresses renders outside it, without the header and footer.
- `/` redirects to `/blog`, because the design has no home page.

**Content model**
- Two single documents, Blog page and Site settings, hold everything that is not a post: headings, labels, navigation, footer, logo, favicon, sharing image, language and not-found copy. The header and footer hold no content of their own.
- Interface text that is never seen, such as the skip link, the navigation's name, the menu button's names and the "opens in a new tab" notice, is content too. It comes from Sanity through a context, so client components do not need it passed down.
- Links are one object type, used everywhere, with a label and an address checked in the Studio. One component renders them: internal paths navigate in place, external ones open in a new tab and say so.
- The featured post is an editor's pick with a fallback to the newest post, so the hero is never empty.
- Posts and categories are identified by their slug in the pages, not their id. The whole list travels to the browser for filtering, and ids are long random strings that add weight.
- Line breaks an editor types in a title are stored by Sanity as a special character. They are turned into real line breaks, so the headings can break where the design does without hard-coding it.
- GROQ queries are typed with Sanity TypeGen, and CI fails if the generated types are out of date.
- The site's language is a setting. It sets `lang` on the page and the date format, with a fallback to English if the code is not valid.
- The framing of a cover is set in Sanity with its crop and hotspot. The post "Creating Daylight - The Devex" uses the original image from the Figma, framed there to match both the post page and the featured card.

**Design system**
- Design tokens live in Tailwind's theme. A dark and a light theme are applied per section, so a component reads the same token and gets the right color wherever it sits.
- The `Text` component's `variant` prop sets the visual style of all typography and the `as` prop sets the HTML element, so appearance and semantics are chosen independently.
- Buttons are a function that returns classes, not a component. The same look applies to a link, a button or a decorative span without wrapping one in another.
- Effects that Tailwind has no utility for (the navbar surface, card shadows, masks, the hero gradient) are named utilities in `globals.css`, used like any other class.
- Posts on the grid are sorted by publish date, newest first. Following the Figma, the first row displays cover images and the rest are text-only. "First row" follows the number of columns on screen.
- Layout measurements in the Figma are not standardized. The page container is 1436 px wide with 32 px gutters (12 px on phones), taken from the blog frame, and the footer has its own slightly wider container, as in its component. Spacing uses Tailwind's scale, with the odd values of the design kept where they matter.
- On mobile, the footer wordmark fits the screen and reads "basement." in full, as it does on desktop. The Figma mobile frame lets it run past the right edge and cuts the last characters.
- The hero glow is centered on the page. In the Figma desktop frame its ellipse sits 37 px left of center, which reads as a mistake next to the centered featured card.
- Main buttons are flat at rest and show the glow of the Figma button on hover. The Figma component has no hover state, so its glow became one.
- The favicon is a Site settings field, like the logo.

**Search engines and agents**
- The site's name and public address are Site settings fields. Canonical addresses, the sitemap, the feed and the structured data are all built from that one address, so moving to another domain is an edit in the Studio. If it is empty, the address Vercel deploys to is used.
- The blog's canonical address is `/blog` whatever the filter. Filtering only hides posts already on the page, so every filtered view is the same document.
- `robots.txt`, the sitemap, the feed and both `llms` files are generated ahead of time like the pages, and refresh with the same webhook. None of them runs on a visit.
- `llms.txt` follows the llmstxt.org proposal: a Markdown index an agent can read in one request. `llms-full.txt` holds the full text of every post, taken from the Portable Text as plain text in the query, so an agent does not have to parse HTML or run JavaScript.
- Structured data is written by the server as a script tag, with `<` escaped so content from the CMS cannot close the tag.
- A page that sets its canonical address replaces the layout's whole list of alternates in Next, so the feed is named again on each of those pages.
- `/typekit` and `/api/` are kept out of search engines: one is a reference for developers, the other is not a page.

**Images**
- Images go through `next/image` with a loader that points at Sanity's image CDN, which already resizes and picks the format. Next's own optimizer is skipped, so nothing is processed twice.
- Image addresses are built from the project id alone. Importing the Sanity client to build them would ship it to the browser.
- The image a page opens with is preloaded and decoded in step with the first paint. Without that, a reload flashed its blur preview before the cached image.
- Link previews use the post's cover cropped to 1200 × 630 as a JPEG, because not every crawler reads newer formats.

**Interactions**
- Motion handles what needs gestures, elements entering and leaving, or layout: the menu, the post grid, the card borders, the hero glow, the static reveals. Hover and focus states are CSS, because they must work before any JavaScript loads and cost nothing.
- Motion's animation engine loads after the first paint: on the visitor's first input, or two seconds after the page has loaded. Until then animated elements render as plain HTML. Loaded up front it cost four points of Lighthouse performance; deferred it costs one. A page that opens already scrolled, or with an animation on screen from the start like the not-found page, asks for it at once.
- Components use Motion's light `m` elements in strict mode, which throws an error if the full version is used by mistake and the saving is lost.
- Anything that animates without stopping moves only transforms and opacity, which the browser composites without redrawing. A first version of the hero's static redrew a large layer several times a second and dropped the page to 7 frames per second; it was removed.
- The card border light and the hero's waves use motion values, which update the page without re-rendering React.
- Television static and the button's rippling glow are SVG filters. The static is driven by one number that Motion animates from 0 to 1, and the filter is removed when it ends.
- Dragging related posts is added on top of an ordinary scroll box, not built in place of one. Touch, the keyboard, the wheel and a page without JavaScript keep working, and only the mouse gesture depends on Motion. The glide stops at the ends without bouncing, as a scroll box does.
- The reading progress bar is CSS alone, tied to the scroll position. A library would add weight for the same result.
- The posts section changes theme with CSS alone. A scroll-driven animation keeps a custom property that says whether the section holds the middle of the window, and a style query picks the theme from it. Theme colors are registered custom properties, which is what lets them fade. A first version did this in JavaScript: the server had to send one theme and the browser corrected it a moment later, which flashed on every reload. CSS knows the scroll position before the first paint.
- That change is instant for the first second after a page opens. A reload paints at the top and then jumps to where the visitor was, and the jump would otherwise play as a fade.
- The Figma shows the posts section light. It is served light to browsers without scroll-driven animations, and it is light whenever it is the section being read.
- Reduced motion is handled in one place for movement, and case by case where an effect is not movement: continuous animations hold still, the static reveal is skipped, and the rippling glow becomes the still one.
- The hero glow is excluded from scroll anchoring. It never stops resizing, and a browser that restored the scroll position against it on reload landed in the wrong place.
- GSAP was not added. Motion already covers the interactions, and a second animation library would be more JavaScript for no new capability.
- There is no entrance animation on the hero and no loading screen. The hero is the first thing painted, and hiding it until the engine loads would delay it. Pages are static and prefetched, so a loading screen would almost never show.

**Accessibility**
- The whole card is clickable through one link, its title, stretched over the card. A screen reader hears one link per post, not a link wrapped around a whole card.
- The focus ring is one rule for the whole site, in the text color of the section it is in, so it contrasts on dark and light. On cards it is drawn around the card.
- After "load more", focus moves to the first new post. The button can remove itself, which would otherwise drop focus to the top of the page.
- Scroll boxes get padding for the focus ring, which they would clip, and the fade over related posts lifts while a card has keyboard focus.

**Performance**
- The first response is kept small. A server sends about 14 kB before waiting for the browser to answer, and a page that fits arrives one round trip sooner. That is why blur previews are tiny and only on the first image, and why ids are not sent.
- Measurements are medians of several Lighthouse runs on a production build, because single runs vary by several points.

**Testing and CI**
- Tests are end to end, with Playwright, on what the brief asks for and what broke during the build: keyboard navigation, sideways overflow, and the category filter in the address. There are no unit tests: the site has almost no logic of its own to isolate.
- CI has three workflows. Lint and the type check run on every push. Lighthouse and Playwright run against each Vercel preview, where performance only warns, because preview servers are slower, and SEO is checked audit by audit, because previews are deliberately hidden from search engines. Production is held to thresholds on all four categories.

## Trade-offs
- Filtering runs over at most the 100 newest posts, all sent with the page. For a blog of this size it is the fastest option. A much larger one would need paging on the server.
- Only the image a page opens with (the featured post's cover, a post's cover) has a blur preview. It is a 16 px version generated on the server, about 0.2 kB, where Sanity's stored preview weighs 1.4 kB. Images further down load lazily before they scroll into view, so they go without one. A preview travels twice in the HTML, and keeping them small lets the first response fit in the server's first round of packets, which took about 150 ms off the first paint on a slow connection.
- Decorations that arrive through static (the footer wordmark, the "404") stay hidden until Motion's engine loads. If JavaScript fails they do not appear. Nothing a visitor has to read is animated this way.
- The reading progress bar needs scroll-driven animations in CSS. Browsers without them show no bar.
- The same goes for the posts section's change of theme: browsers without scroll-driven animations and style queries show it light at all times, as in the Figma.
- The rippling button glow and the static were checked in Chromium only.
- The arrows next to "Go back" and on the card buttons ship with the code. They are decoration, hidden from screen readers, and the labels beside them come from Sanity.
- The menu icon ships with the code instead of Sanity. It is part of the menu button's design, and this way we can animate it freely.
- Animation timings, routes and the quotation marks around pull quotes are in the code. They are behavior and typography, not content.

## Caveats
- A post without an excerpt uses the site's description in search results and link previews. Most sample posts have none yet.
- The mobile menu dropdown has no frame in the Figma file. It reuses the navbar's surface and lists the same links and button.
- The Figma body text for "Creating Daylight - The Devex" contained two duplicated sentences with different styles. I removed the duplicated ones, so the post body differs slightly from the design. Can be reverted from the CMS.
- Three posts have no image in the Figma file, so I re-used the ones from the posts that do.

## Accessibility
- Small grey text on black (footer copyright, quote attributions) uses #767676 instead of the Figma's #666666, which falls short of the 4.5:1 contrast ratio. Lines and dots keep the original grey.
- Footer links on mobile are 24px tall instead of the 20px line pitch in the Figma, so every link meets the minimum touch target size.
- A "Skip to content" link is the first focusable element, so keyboard users can bypass the navigation on every page.
