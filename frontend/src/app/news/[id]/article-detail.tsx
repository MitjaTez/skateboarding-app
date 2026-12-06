"use client";

import { BackButton } from "@/src/components/buttons/BackButton";
import GoTopButton from "@/src/components/buttons/GoTopButton";
import ArticleCard from "@/src/components/cards/ArticleCard";
import Loader from "@/src/components/loader/Loader";
import Text from "@/src/components/text/Text";

import {
  useFetchArticle,
  useFetchArticles,
} from "@/src/services/article-service";

export default function ArticleDetail({ id }: { id: number }) {
  const articleId = id;

  const { data: article, isLoading } = useFetchArticle(articleId);
  const { data: articles } = useFetchArticles();

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0f0f0f]">
        <Loader />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0f0f0f]">
        <Text name="D/44 Regular" color="text-main-title-color">
          Article not found
        </Text>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0f0f0f]">
      <GoTopButton />

      <div className="p-4 pt-20">
        <BackButton />
      </div>

      <div className="mx-auto mb-20 w-full max-w-[1200px] flex-1 px-4">
        <article className="overflow-hidden rounded-2xl border border-white/8 bg-[#1a1a1a]">
          {article.image ? (
            <div className="h-64 w-full overflow-hidden md:h-96 lg:h-[32rem]">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex h-64 w-full items-center justify-center bg-[#141414] text-5xl opacity-20 md:h-96">
              📰
            </div>
          )}

          <div className="p-5 md:p-8">
            {/* title, date row and description stay exactly the same */}
          </div>
        </article>

        {articles && articles.length > 1 && (
          <div className="mt-12 border-t border-white/8 pt-10">
            {/* header unchanged */}

            <div className="flex flex-col gap-3 md:gap-4">
              {articles
                .filter((a) => a.id !== article.id)
                .slice(0, 3)
                .map((related) => (
                  <ArticleCard
                    key={related.id}
                    id={related.id}
                    title={related.title}
                    description={related.description}
                    url={related.image ?? undefined}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
