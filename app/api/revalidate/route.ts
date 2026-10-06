import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAGS, type ContentTag } from "@/lib/sanity/fetch";

type WebhookPayload = { _type?: string };

function isContentTag(value: string | undefined): value is ContentTag {
  return CONTENT_TAGS.includes(value as ContentTag);
}

/**
 * Called by a Sanity webhook when a document is published, changed or deleted.
 * The request is signed with `SANITY_REVALIDATE_SECRET`.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "Revalidation is not configured" }, { status: 500 });
  }

  // `false` skips the helper's three second pause. That pause waits for Sanity's CDN
  // to catch up, and this app reads from the live API instead (`useCdn: false`).
  const { isValidSignature, body } = await parseBody<WebhookPayload>(request, secret, false);

  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  if (!isContentTag(body?._type)) {
    return NextResponse.json({ message: "Unknown document type" }, { status: 400 });
  }

  // `expire: 0` makes the next visit wait for fresh content, so an editor
  // sees the change on the first reload and not on the second.
  revalidateTag(body._type, { expire: 0 });

  return NextResponse.json({ revalidated: body._type });
}
