"use client";

import { useEffect, useRef } from "react";
import Loader from "@/src/components/loader/Loader";
import GoTopButton from "@/src/components/buttons/GoTopButton";
import { useInfiniteArticles } from "@/src/services/article-service";
import Text from "@/src/components/text/Text";
import ArticleCard from "@/src/components/cards/ArticleCard";

export default function NewsPage() {
  const {
    data,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteArticles();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bottomRef.current;
    if (!el || !hasNextPage || isFetchingNextPage || isFetchNextPageError)
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-main-background">
        <Loader />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-main-background">
        <Text name="D/32 Regular" color="text-main-title-color">
          Couldn&apos;t load articles. Try again later.
        </Text>
      </div>
    );
  }

  const articles = data.pages.flatMap((p) => p.data);
  const total = data.pages[0].total;

  return (
    <div className="flex min-h-screen flex-col">
      <GoTopButton />
      <main className="flex w-full flex-grow flex-col items-center bg-main-background px-3 pb-10 pt-20 md:px-4 lg:pb-20">
        <div className="mb-6 flex flex-col items-center gap-2">
          <Text
            name="D/57 Semibold"
            mobile="M/33"
            color="text-main-title-color"
          >
            News
          </Text>
          <Text
            name="D/18 Regular"
            mobile="M/16 Medium"
            color="text-secondary-title-color"
          >
            {`( ${total} ${total === 1 ? "article" : "articles"} found )`}
          </Text>
        </div>

        <div className="flex w-full max-w-[1200px] flex-col gap-3 md:gap-4">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              title={article.title}
              description={article.description}
              url={article.image ?? undefined}
            />
          ))}
        </div>

        <div ref={bottomRef} className="h-1 w-full" />
        {isFetchingNextPage && <Loader size={40} />}
        {isFetchNextPageError && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            className="text-brand"
          >
            Couldn&apos;t load more. Retry
          </button>
        )}
      </main>
    </div>
  );
}
