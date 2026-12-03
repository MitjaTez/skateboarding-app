"use client";

import { BackButton } from "@/src/components/buttons/BackButton";
import GoTopButton from "@/src/components/buttons/GoTopButton";
import ArticleCard from "@/src/components/cards/ArticleCard";
import Loader from "@/src/components/loader/Loader";
import Navbar from "@/src/components/navigation/Navbar";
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

  const [cover, ...gallery] = article.images;

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0f0f0f]">
      <GoTopButton />

      <div className="p-4 pt-20">
        <BackButton />
      </div>

      <div className="mx-auto mb-20 w-full max-w-[1200px] flex-1 px-4">
        <article className="overflow-hidden rounded-2xl border border-white/8 bg-[#1a1a1a]">
          {cover ? (
            <div className="h-64 w-full overflow-hidden md:h-96 lg:h-[32rem]">
              <img
                src={cover.url}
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
            <Text
              name="D/48 Semibold"
              color="text-main-title-color"
              className="mb-4 hidden lg:block"
            >
              {article.title}
            </Text>
            <Text
              name="D/28 Medium"
              color="text-main-title-color"
              className="mb-4 block lg:hidden"
            >
              {article.title}
            </Text>

            <div className="mb-8 flex items-center gap-3 border-b border-white/8 pb-6">
              <div className="flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                  SkateSloTeam
                </span>
              </div>
              <span className="text-white/20">•</span>
              <Text name="D/14 Regular" color="text-secondary-title-color">
                {new Date(article.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Text>
            </div>

            <p className="whitespace-pre-line text-main-title-color">
              {article.description}
            </p>

            {gallery.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {gallery.map((image, index) => (
                  <div
                    key={image.id}
                    className="aspect-[4/3] overflow-hidden rounded-xl border border-white/8"
                  >
                    <img
                      src={image.url}
                      alt={`${article.title} photo ${index + 2}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>

        {articles && articles.length > 1 && (
          <div className="mt-12 border-t border-white/8 pt-10">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/8" />
              <Text
                name="D/32 Regular"
                color="text-secondary-title-color"
                className="hidden md:block"
              >
                Latest Posts
              </Text>
              <Text
                name="M/24"
                color="text-secondary-title-color"
                className="block md:hidden"
              >
                Latest Posts
              </Text>
              <div className="h-px flex-1 bg-white/8" />
            </div>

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
                    url={related.images[0]?.url}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
