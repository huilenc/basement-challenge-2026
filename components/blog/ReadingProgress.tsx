/**
 * A thin bar along the top of the window that fills as the page is read.
 * Driven by the scroll position in CSS alone (`reading-progress` in globals.css),
 * so it needs no JavaScript. Browsers without scroll-driven animations show no bar.
 * Decorative: the scrollbar already carries this information.
 */
export function ReadingProgress() {
  return <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-50 h-1 origin-left bg-accent" />;
}
