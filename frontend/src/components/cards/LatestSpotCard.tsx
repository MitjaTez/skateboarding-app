"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Loader from "../loader/Loader";
import Text from "../text/Text";

interface Props {
  data?: {
    id: number;
    name: string;
    location?: string;
    images?: { url: string }[];
  } | null;
  isLoading: boolean;
  isError: boolean;
  href: string;
  errorText: string;
  from: "left" | "right";
}

const LatestSpotCard = ({
  data,
  isLoading,
  isError,
  href,
  errorText,
  from,
}: Props) => {
  if (isLoading) return <Loader />;

  const x = from === "left" ? -100 : 100;

  const wrapper = {
    initial: { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 12,
      mass: 0.8,
    },
    viewport: { once: true, amount: 0.1 },
    className: "h-[20rem] lg:h-[25rem] w-full flex justify-center",
  };

  if (isError || !data) {
    return (
      <motion.div {...wrapper}>
        <div className="relative h-full w-full bg-gray-200 rounded-md overflow-hidden animate-pulse">
          <div className="h-full w-full bg-gray-300" />

          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <Text name="D/16 Regular" color="text-white">
              {errorText}
            </Text>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div {...wrapper}>
      <Link
        href={href}
        className="relative group h-full w-full bg-white rounded-md overflow-hidden 
          transition-all duration-300 ease-in-out cursor-pointer transform z-10
          hover:z-50 hover:shadow-2xl hover:shadow-accent/10"
      >
        <img
          src={data.images?.[0]?.url}
          alt={data.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <Text name="D/24 Medium" color="text-white">
            {data.name}
          </Text>
          {data.location && (
            <Text name="D/14 Regular" color="text-white">
              {data.location}
            </Text>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default LatestSpotCard;
