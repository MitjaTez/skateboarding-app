import Link from "next/link";
import Text from "../text/Text";

export interface ArticleCardProps {
  title: string;
  description: string;
  id: string | number;
  url?: string;
}

export default function ArticleCard({
  title,
  description,
  id,
  url,
}: ArticleCardProps) {
  return (
    <Link href={`/news/${id}`}>
      <article className="group relative flex cursor-pointer gap-3 rounded-2xl border border-white/8 bg-[#1a1a1a] p-4 transition-all duration-300 hover:border-accent/30 hover:bg-[#1f1f1f] md:gap-4">
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <Text
              name="D/24 Medium"
              color="text-main-title-color"
              className="hidden line-clamp-2 transition-colors group-hover:text-accent md:block"
            >
              {title}
            </Text>
            <Text
              name="D/16 Medium"
              color="text-main-title-color"
              className="block line-clamp-2 transition-colors group-hover:text-accent md:hidden"
            >
              {title}
            </Text>

            <Text
              name="D/14 Regular"
              color="text-secondary-title-color"
              className="mt-1 line-clamp-2 md:mt-2 md:line-clamp-3"
            >
              {description}
            </Text>
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-accent/70 transition-colors group-hover:text-accent">
              Read more
            </span>
            <span className="text-accent/70 transition-all group-hover:translate-x-1 group-hover:text-accent">
              →
            </span>
          </div>
        </div>

        <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#141414] md:h-36 md:w-40">
          {url ? (
            <img
              src={url}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <span className="text-3xl opacity-20" aria-hidden="true">
              📰
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
