// FavoritesGrid.tsx
import Link from "next/link";
import Loader from "@/src/components/loader/Loader";
import Text from "@/src/components/text/Text";

export interface FavoriteItem {
  id: number;
  name: string;
  location?: string;
  imageUrl?: string;
}

interface Props {
  items: FavoriteItem[];
  isLoading: boolean;
  isError: boolean;
  hrefPrefix: string;
  emptyText: string;
}

export const FavoritesGrid = ({
  items,
  isLoading,
  isError,
  hrefPrefix,
  emptyText,
}: Props) => {
  if (isLoading)
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader />
      </div>
    );

  if (isError)
    return (
      <p className="flex h-48 items-center justify-center text-sm text-red-400">
        Couldn&apos;t load favorites.
      </p>
    );

  if (items.length === 0)
    return (
      <p className="flex h-48 items-center justify-center text-sm text-white/25">
        {emptyText}
      </p>
    );

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.id}
          href={`${hrefPrefix}/${item.id}`}
          className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#0f0f0f] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10"
        >
          {item.imageUrl && (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-3">
            <Text name="D/16 Regular" color="text-white">
              {item.name}
            </Text>
            {item.location && (
              <Text name="D/14 Regular" color="text-white/60">
                {item.location}
              </Text>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};
