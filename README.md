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

**Content in Sanity**
- Documents: post, author and category.
- Blog page (single document): hero heading, featured post, posts heading, posts per page, and every label on the blog and post pages (filters, buttons, "go back", previous, next, related).
- Site settings (single document): site title and description, language, sharing image, favicon, logo with alternative text, navigation, header button, footer columns, wordmark, copyright, note and badge, not-found code and copy, and interface labels (skip link, navigation name, menu button, new-tab notice).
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
- Button styles (`buttonStyles`) that work on a link or a button: main dark and light, secondary orange, light and grey.

**Interactions**
- Mobile menu that slides and fades open and closed, with an icon whose three lines fold into a cross.
- Filtering and "load more": cards fade and rise in one after another, fade out, and slide to their new place.
- Card borders catch the light on the side facing the mouse, and the light travels along the edge as the mouse moves.
- Main buttons: the glow of the Figma button appears on hover and keeps rippling while the hover lasts. They shrink slightly when pressed.
- Card buttons slide an arrow out when their card is hovered or focused. The "go back" arrow slides left.
- The hero glow gives off slow waves of light, like a low sun.
- The footer wordmark tunes in through television static when it scrolls into view.
- The not-found page has a huge "404" behind its text that tunes in the same way.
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

- The `Text` component's `variant` prop sets the visual style of all typography and the `as` prop sets the HTML element, so appearance and semantics are chosen independently.
- The header holds no content of its own. The site title and description, the logo with its alternative text, and the interface labels (skip link, navigation name, menu button, new-tab notice) all come from the Site settings document.
- Posts on the grid are sorted by publish date, newest first. Following the Figma, the first row displays cover images and the rest are text-only.
- On mobile, the footer wordmark fits the screen and reads "basement." in full, as it does on desktop. The Figma mobile frame lets it run past the right edge and cuts the last characters.
- Pages are static and refresh when content changes. A Sanity webhook calls `/api/revalidate`, which refreshes every page that reads the changed document type, so an edit shows on the next visit. As a safety net, content is also re-fetched at most every 60 seconds. This keeps the Sanity client out of the browser, which a live connection would need.
- Motion's animation engine loads after the first paint: on the visitor's first input, or two seconds after the page has loaded. Until then animated elements render as plain HTML. Loaded up front it cost four points of Lighthouse performance; deferred it costs one. A page with an animation on screen from the start, like the not-found page, asks for it at once.
- The favicon is a Site settings field, like the logo.
- Main buttons are flat at rest and show the glow of the Figma button on hover. The Figma component has no hover state, so its glow became one.
- The hero glow is centered on the page. In the Figma desktop frame its ellipse sits 37 px left of center, which reads as a mistake next to the centered featured card.

## Trade-offs
- Only the image a page opens with (the featured post's cover, a post's cover) has a blur preview. It is a 16 px version generated on the server, about 0.2 kB, where Sanity's stored preview weighs 1.4 kB. Images further down load lazily before they scroll into view, so they go without one. A preview travels twice in the HTML, and keeping them small lets the first response fit in the server's first round of packets, which took about 150 ms off the first paint on a slow connection.
- The arrows next to "Go back" and on the card buttons ship with the code. They are decoration, hidden from screen readers, and the labels beside them come from Sanity.
- The menu icon ships with the code instead of Sanity. It is part of the menu button's design, and this way we can animate it freely.


## Caveats
- The mobile menu dropdown has no frame in the Figma file. It reuses the navbar's surface and lists the same links and button.
- The Figma body text for "Creating Daylight - The Devex" contained two duplicated sentences with different styles. I removed the duplicated ones, so the post body differs slightly from the design. Can be reverted from the CMS.
- Three posts have no image in the Figma file, so I re-used the ones from the posts that do.

## Accessibility
- Small grey text on black (footer copyright, quote attributions) uses #767676 instead of the Figma's #666666, which falls short of the 4.5:1 contrast ratio. Lines and dots keep the original grey.
- Footer links on mobile are 24px tall instead of the 20px line pitch in the Figma, so every link meets the minimum touch target size.
- A "Skip to content" link is the first focusable element, so keyboard users can bypass the navigation on every page.
