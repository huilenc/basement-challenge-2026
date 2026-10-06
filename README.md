## Technical Decisions

- The `Text` component's `variant` prop sets the visual style of all typography and the `as` prop sets the HTML element, so appearance and semantics are chosen independently.
- The header holds no content of its own. The site title and description, the logo with its alternative text, and the interface labels (skip link, navigation name, menu button, new-tab notice) all come from the Site settings document.
- Posts on the grid are sorted by publish date, newest first. Following the Figma, the first row displays cover images and the rest are text-only.
- On mobile, the footer wordmark fits the screen and reads "basement." in full, as it does on desktop. The Figma mobile frame lets it run past the right edge and cuts the last characters.
- Pages are static and refresh when content changes. A Sanity webhook calls `/api/revalidate`, which refreshes every page that reads the changed document type, so an edit shows on the next visit. As a safety net, content is also re-fetched at most every 60 seconds. This keeps the Sanity client out of the browser, which a live connection would need.

## Trade-offs
- The menu icon ships with the code instead of Sanity. It is part of the menu button's design, and this way we can animate it freely.


## Caveats
- The mobile menu dropdown has no frame in the Figma file. It reuses the navbar's surface and lists the same links and button.
- The Figma body text for "Creating Daylight - The Devex" contained two duplicated sentences with different styles. I removed the duplicated ones, so the post body differs slightly from the design. Can be reverted from the CMS.
- Three posts have no image in the Figma file, so I re-used the ones from the posts that do.

## Accessibility
- Small grey text on black (footer copyright, quote attributions) uses #767676 instead of the Figma's #666666, which falls short of the 4.5:1 contrast ratio. Lines and dots keep the original grey.
- Footer links on mobile are 24px tall instead of the 20px line pitch in the Figma, so every link meets the minimum touch target size.
- A "Skip to content" link is the first focusable element, so keyboard users can bypass the navigation on every page.
