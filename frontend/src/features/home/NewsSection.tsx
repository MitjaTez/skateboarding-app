"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Text from "../../components/text/Text";
import Loader from "@/src/components/loader/Loader";
import ArticleCard from "@/src/components/cards/ArticleCard";
import { useFetchArticles } from "@/src/services/article-service";
import Button from "@/src/components/buttons/Button";

const LATEST_COUNT = 3;

function Section({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 12, mass: 0.8 }}
      viewport={{ once: true, amount: 0.1 }}
      className="w-full"
    >
      <Text
        name="D/44 Regular"
        mobile="M/33"
        color="text-main-title-color"
        className="block text-center md:text-start"
      >
        What&apos;s new?
      </Text>
      {children}
    </motion.div>
  );
}

function SkeletonList({ message }: { message: string }) {
  return (
    <div className="relative flex w-full flex-col gap-3 pt-4">
      {[1, 2, 3].map((index) => (
        <div
          key={index}
          className="flex animate-pulse gap-3 rounded-2xl border border-white/8 bg-[#1a1a1a] p-4 md:gap-4"
        >
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <div className="mb-2 h-5 w-3/4 rounded-lg bg-white/6" />
              <div className="mb-3 h-5 w-1/2 rounded-lg bg-white/6" />
              <div className="mb-2 h-3.5 w-full rounded-lg bg-white/4" />
              <div className="h-3.5 w-5/6 rounded-lg bg-white/4" />
            </div>
            <div className="mt-3">
              <div className="h-3.5 w-20 rounded-lg bg-white/4" />
            </div>
          </div>
          <div className="h-24 w-24 flex-shrink-0 rounded-xl bg-white/6 md:h-36 md:w-40" />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="rounded-xl border border-white/8 bg-[#1a1a1a]/95 px-6 py-3 shadow-xl">
          <Text name="D/18 Medium" color="text-secondary-title-color">
            {message}
          </Text>
        </div>
      </div>
    </div>
  );
}

export default function NewsSection() {
  const { data: articles, isLoading, isError } = useFetchArticles();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader size={40} />
      </div>
    );
  }

  if (isError || !articles || articles.length === 0) {
    return (
      <Section>
        <SkeletonList
          message={
            isError ? "Failed to load articles" : "No articles available"
          }
        />
      </Section>
    );
  }

  const latest = articles.slice(0, LATEST_COUNT);

  return (
    <Section>
      <div className="flex w-full flex-col gap-3 pt-4 md:gap-4">
        {latest.map((article) => (
          <ArticleCard
            key={article.id}
            id={article.id}
            title={article.title}
            description={article.description}
            url={article.image ?? undefined}
          />
        ))}
      </div>

      <div className="w-full mt-4 flex justify-center items-center">
        <Button variant="darkAccent">
          {" "}
          <Link href="/news">
            <Text name="D/20 Medium" mobile="M/16 Medium" color="text-white">
              View all news →
            </Text>{" "}
          </Link>
        </Button>{" "}
      </div>
    </Section>
  );
}
