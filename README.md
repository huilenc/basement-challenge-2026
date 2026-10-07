## Technical Decisions

- The `Text` component's `variant` prop sets the visual style of all typography and the `as` prop sets the HTML element, so appearance and semantics are chosen independently.
- The header holds no content of its own. The site title and description, the logo with its alternative text, and the interface labels (skip link, navigation name, menu button, new-tab notice) all come from the Site settings document.
- Posts on the grid are sorted by publish date, newest first. Following the Figma, the first row displays cover images and the rest are text-only.
- On mobile, the footer wordmark fits the screen and reads "basement." in full, as it does on desktop. The Figma mobile frame lets it run past the right edge and cuts the last characters.
- Pages are static and refresh when content changes. A Sanity webhook calls `/api/revalidate`, which refreshes every page that reads the changed document type, so an edit shows on the next visit. As a safety net, content is also re-fetched at most every 60 seconds. This keeps the Sanity client out of the browser, which a live connection would need.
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
