"use client";

import DOMPurify from "isomorphic-dompurify";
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
  const { data: article, isLoading } = useFetchArticle(id);
  const { data: latest } = useFetchArticles(1, 4);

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

  const related = (latest?.data ?? [])
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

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
            <Text
              name="D/48 Semibold"
              mobile="M/26 Medium"
              color="text-main-title-color"
              className="mb-4"
            >
              {article.title}
            </Text>

            <div className="mb-8 flex items-center gap-3 border-b border-white/8 pb-6">
              <div className="flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-3 py-1">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-brand">
                  SkateSloTeam
                </span>
              </div>
              <span className="text-white/20">•</span>
              <Text name="D/14 Regular" color="text-secondary-title-color">
                {article.createdAt
                  ? new Date(article.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Unknown"}
              </Text>
            </div>

            <div
              className="text-main-title-color"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(article.description || ""),
              }}
            />
          </div>
        </article>

        {related.length > 0 && (
          <div className="mt-12 pt-10">
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/8" />
              <Text
                name="D/32 Regular"
                mobile="M/24"
                color="text-secondary-title-color"
              >
                Latest Posts
              </Text>

              <div className="h-px flex-1 bg-white/8" />
            </div>

            <div className="flex flex-col gap-3 md:gap-4">
              {related.map((item) => (
                <ArticleCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  description={item.description}
                  url={item.image ?? undefined}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
