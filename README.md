## Technical Decisions

- The `Text` component's `variant` prop sets the visual style of all typography and the `as` prop sets the HTML element, so appearance and semantics are chosen independently.
- Posts on the grid are sorted by publish date, newest first. Following the Figma, the first row displays cover images and the rest are text-only.

## Trade-offs


## Caveats
- The Figma body text for "Creating Daylight - The Devex" contained two duplicated sentences with different styles. I removed the duplicated ones, so the post body differs slightly from the design. Can be reverted from the CMS.
- Three posts have no image in the Figma file, so I re-used the ones from the posts that do.

## Accessibility
- A "Skip to content" link is the first focusable element, so keyboard users can bypass the navigation on every page.
