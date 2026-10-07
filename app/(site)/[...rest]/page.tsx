import { notFound } from "next/navigation";

/**
 * Catches every address no other route matches, so the not-found page
 * renders inside the site layout, with its header and footer.
 */
export default function UnknownPage() {
  notFound();
}
