/**
 * Lets keyboard users jump past the nav.
 */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-basement-white focus:px-4 focus:py-2 focus:text-body focus:font-semibold focus:text-basement-black"
    >
      {label}
    </a>
  );
}
