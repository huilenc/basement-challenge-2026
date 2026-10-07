"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { clsx } from "clsx";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CATEGORIES_QUERY_RESULT } from "@/sanity.types";
import { PostCard, type Post } from "@/components/blog/PostCard";
import { buttonStyles } from "@/components/ui/buttonStyles";

// Cards in the first row show their cover image. The grid has one column on
// phones (where the design still shows three covers), two from `sm` and three from `lg`.
const TWO_COLUMN_ROW = 2;
const THREE_COLUMN_ROW = 3;

// Each card added by "load more" starts a little after the one before it.
const STAGGER = 0.05;
const EASE = [0.22, 1, 0.36, 1] as const;

// The chosen category lives in the address, as `?category=<slug>`, so a
// filtered view can be shared, reloaded and reached with the back button.
const CATEGORY_PARAM = "category";
const CATEGORY_CHANGE = "categorychange";

function subscribeToAddress(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CATEGORY_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CATEGORY_CHANGE, onChange);
  };
}

function categoryInAddress() {
  return new URLSearchParams(window.location.search).get(CATEGORY_PARAM);
}

function imageFor(index: number) {
  if (index < TWO_COLUMN_ROW) return "always";
  if (index < THREE_COLUMN_ROW) return "wide";
  return "none";
}

type PostsExplorerProps = {
  posts: Post[];
  categories: CATEGORIES_QUERY_RESULT;
  pageSize: number;
  /** Language code from Site settings, for the dates. */
  locale?: string | null;
  labels: {
    filters: string | null;
    allPosts: string | null;
    postCta: string | null;
    loadMore: string | null;
  };
};

/**
 * Category filters, the post grid and "load more". Filtering and paging
 * happen in the browser over the posts the server already sent, and the
 * chosen category is kept in the address.
 */
export function PostsExplorer({
  posts,
  categories,
  pageSize,
  locale,
  labels
}: PostsExplorerProps) {
  // The server renders every post: it cannot see the address of a static page.
  const requested = useSyncExternalStore(subscribeToAddress, categoryInAddress, () => null);
  // An address can name a category that does not exist: then every post shows.
  const categorySlug = categories.some((category) => category.slug === requested) ? requested : null;

  // How far "load more" has gone, for the category it was pressed in.
  // Changing category starts over without an effect.
  const [paging, setPaging] = useState({ categorySlug, count: pageSize, enterFrom: 0 });
  const current = paging.categorySlug === categorySlug ? paging : { categorySlug, count: pageSize, enterFrom: 0 };
  const visibleCount = current.count;
  const enterFrom = current.enterFrom;
  const listRef = useRef<HTMLUListElement>(null);
  // Index of the first card added by "load more", waiting to receive focus.
  const focusIndexRef = useRef<number | null>(null);

  // "Load more" can remove itself, which would drop focus back to the page start.
  useEffect(() => {
    const index = focusIndexRef.current;
    if (index === null) return;
    focusIndexRef.current = null;
    listRef.current?.children[index]?.querySelector("a")?.focus();
  }, [visibleCount]);

  const matching = categorySlug
    ? posts.filter((post) => post.categories?.some((category) => category.slug === categorySlug))
    : posts;
  const visible = matching.slice(0, visibleCount);

  const loadMore = () => {
    focusIndexRef.current = visibleCount;
    // Cards from `enterFrom` on are new, and enter one after another.
    setPaging({ categorySlug, count: visibleCount + pageSize, enterFrom: visibleCount });
  };

  const selectCategory = (nextSlug: string | null) => {
    const address = new URL(window.location.href);
    if (nextSlug) address.searchParams.set(CATEGORY_PARAM, nextSlug);
    else address.searchParams.delete(CATEGORY_PARAM);

    window.history.pushState(null, "", address);
    window.dispatchEvent(new Event(CATEGORY_CHANGE));
  };

  const filters = [
    { slug: null, label: labels.allPosts },
    ...categories.map((category) => ({ slug: category.slug, label: category.title })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label={labels.filters ?? undefined}
        className="-mx-3 -my-2 flex gap-6 overflow-x-auto px-4.5 py-2 scrollbar-none md:-mx-2 md:gap-10 md:px-2"
      >
        {filters.map((filter) => {
          const active = filter.slug === categorySlug;

          return (
            <button
                key={filter.slug ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(filter.slug)}
                className={clsx(
                  "relative cursor-pointer font-mono text-label whitespace-nowrap uppercase transition-colors duration-200 hover:text-fg",
                  active ? "text-fg" : "text-muted",
                )}
              >
                {filter.label}
                {active && (
                  <m.span
                    layoutId="active-filter"
                    aria-hidden
                    transition={{ duration: 0.3, ease: EASE }}
                    className="absolute inset-x-0 -bottom-1 h-px bg-fg"
                  />
                )}
              </button>
          );
        })}
      </div>

      <ul ref={listRef} className="relative mt-2.75 grid gap-3 sm:grid-cols-2 md:mt-13.75 md:gap-8 lg:grid-cols-3">
        <AnimatePresence
          initial={false}
          mode="popLayout"
        >
          {visible.map((post, index) => (
            <m.li
              key={post.slug}
              layout="position"
              initial={{
                opacity: 0,
                y: 16
              }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.35,
                  ease: EASE,
                  delay: Math.max(index - enterFrom, 0) * STAGGER
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.97,
                transition: {
                  duration: 0.15
                }
              }}
              transition={{
                layout: {
                  duration: 0.35,
                  ease: EASE
                }
              }}
            >
              <PostCard
                post={post}
                image={imageFor(index)}
                ctaLabel={labels.postCta}
                locale={locale}
              />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {visible.length < matching.length && labels.loadMore && (
        <div className="mt-10 flex justify-center md:mt-24">
          <button
            type="button"
            onClick={loadMore}
            className={buttonStyles("main-themed")}
          >
            {labels.loadMore}
          </button>
        </div>
      )}
    </>
  );
}
