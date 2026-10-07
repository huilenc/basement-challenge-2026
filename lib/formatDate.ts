const FALLBACK_LOCALE = "en";
const formatters = new Map<string, Intl.DateTimeFormat>();

function formatterFor(locale: string) {
  let formatter = formatters.get(locale);

  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      year: "numeric",
      // Publish dates are stored in UTC. Without this, the day shifts with the server's zone.
      timeZone: "UTC",
    });
    formatters.set(locale, formatter);
  }

  return formatter;
}

/**
 * Formats an ISO date in the site's language: "Jan 3, 2025" in English.
 * `locale` is the language code from Site settings.
 */
export function formatDate(iso: string, locale?: string | null) {
  const date = new Date(iso);

  try {
    return formatterFor(locale || FALLBACK_LOCALE).format(date);
  } catch {
    // A code the browser does not know must not take the page down.
    return formatterFor(FALLBACK_LOCALE).format(date);
  }
}
