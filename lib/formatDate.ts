const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  // Publish dates are stored in UTC. Without this, the day shifts with the server's zone.
  timeZone: "UTC",
});

/**
 * Formats an ISO date as "Jan 3, 2025".
 */
export function formatDate(iso: string) {
  return formatter.format(new Date(iso));
}
