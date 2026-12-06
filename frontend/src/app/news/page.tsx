"use client";

import Navbar from "@/src/components/navigation/Navbar";
import Loader from "@/src/components/loader/Loader";
import GoTopButton from "@/src/components/buttons/GoTopButton";
import { useFetchArticles } from "@/src/services/article-service";
import Text from "@/src/components/text/Text";
import ArticleCard from "@/src/components/cards/ArticleCard";

export default function NewsPage() {
  const { data: articles, isLoading, isError } = useFetchArticles();

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-main-background">
        <Loader />
      </div>
    );
  }

  if (isError || !articles) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-main-background">
        <Text name="D/32 Regular" color="text-main-title-color">
          Couldn&apos;t load articles. Try again later.
        </Text>
      </div>
    );
  }

  const countLabel = `( ${articles.length} ${
    articles.length === 1 ? "article" : "articles"
  } found )`;

  return (
    <div className="flex min-h-screen flex-col">
      <GoTopButton />
      <main className="flex w-full flex-grow flex-col items-center bg-main-background px-3 pb-10 pt-20 md:px-4 lg:pb-20">
        <div className="mb-4 flex w-full max-w-[1300px] items-center justify-center px-2 md:mb-6">
          <div className="flex w-full flex-col items-center justify-center gap-1 md:gap-3">
            <Text
              name="D/57 Semibold"
              color="text-main-title-color"
              className="hidden md:block"
            >
              News
            </Text>
            <Text
              name="D/32 Regular"
              color="text-main-title-color"
              className="block md:hidden"
            >
              News
            </Text>
            <Text
              name="D/18 Regular"
              color="text-secondary-title-color"
              className="hidden md:block"
            >
              {countLabel}
            </Text>
            <Text
              name="D/16 Regular"
              color="text-secondary-title-color"
              className="block md:hidden"
            >
              {countLabel}
            </Text>
          </div>
        </div>

        {articles.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10 text-2xl">
              📰
            </div>
            <Text name="D/18 Regular" color="text-secondary-title-color">
              No articles yet
            </Text>
          </div>
        ) : (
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
        )}
      </main>
    </div>
  );
}
