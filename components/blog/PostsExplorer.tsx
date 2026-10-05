"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { CATEGORIES_QUERY_RESULT } from "@/sanity.types";
import { PostCard, type Post } from "@/components/blog/PostCard";
import { buttonStyles } from "@/components/ui/buttonStyles";

// Cards in the first row show their cover image. The grid has one column on
// phones (where the design still shows three covers), two from `sm` and three from `lg`.
const TWO_COLUMN_ROW = 2;
const THREE_COLUMN_ROW = 3;

function imageFor(index: number) {
  if (index < TWO_COLUMN_ROW) return "always";
  if (index < THREE_COLUMN_ROW) return "wide";
  return "none";
}

type PostsExplorerProps = {
  posts: Post[];
  categories: CATEGORIES_QUERY_RESULT;
  pageSize: number;
  labels: {
    filters: string | null;
    allPosts: string | null;
    postCta: string | null;
    loadMore: string | null;
  };
};

/**
 * Category filters, the post grid and "load more". Filtering and paging
 * happen in the browser over the posts the server already sent.
 */
export function PostsExplorer({
  posts,
  categories,
  pageSize,
  labels
}: PostsExplorerProps) {
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(pageSize);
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

  const matching = categoryId
    ? posts.filter((post) => post.categories?.some((category) => category._id === categoryId))
    : posts;
  const visible = matching.slice(0, visibleCount);

  const loadMore = () => {
    focusIndexRef.current = visibleCount;
    setVisibleCount(visibleCount + pageSize);
  };

  const selectCategory = (id: string | null) => {
    setCategoryId(id);
    setVisibleCount(pageSize);
  };

  const filters = [
    { id: null, label: labels.allPosts },
    ...categories.map((category) => ({ id: category._id, label: category.title })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label={labels.filters ?? undefined}
        className="-mx-3 flex gap-6 overflow-x-auto px-4.5 scrollbar-none md:mx-0 md:gap-10 md:px-0"
      >
        {filters.map((filter) => {
          const active = filter.id === categoryId;

          return (
            <button
              key={filter.id ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => selectCategory(filter.id)}
              className={clsx(
                "font-mono text-label whitespace-nowrap uppercase transition-colors duration-200 hover:text-fg",
                active ? "text-fg" : "text-muted",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <ul ref={listRef} className="mt-2.75 grid gap-3 sm:grid-cols-2 md:mt-13.75 md:gap-8 lg:grid-cols-3">
        {visible.map((post, index) => (
          <li key={post._id}>
            <PostCard
              post={post}
              image={imageFor(index)}
              ctaLabel={labels.postCta}
            />
          </li>
        ))}
      </ul>

      {visible.length < matching.length && labels.loadMore && (
        <div className="mt-10 flex justify-center md:mt-24">
          <button
            type="button"
            onClick={loadMore}
            className={buttonStyles("main-dark")}
          >
            {labels.loadMore}
          </button>
        </div>
      )}
    </>
  );
}
