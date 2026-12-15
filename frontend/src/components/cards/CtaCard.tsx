"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Button from "../buttons/Button";
import Text from "../text/Text";

interface CtaCardProps {
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

export default function CtaCard({
  title,
  description,
  buttonLabel,
  href,
}: CtaCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (isExternal(href)) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      router.push(href);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 12, mass: 0.8 }}
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="h-[18rem] w-full max-w-[30rem] overflow-hidden rounded-2xl border border-white/8 bg-[#1a1a1a]">
        <div className="flex h-full w-full flex-col items-center justify-center px-10 text-center">
          <Text
            name="D/28 Medium"
            mobile="M/21"
            color="text-main-title-color"
            className="block"
          >
            {title}
          </Text>

          <Text
            name="D/18 Regular"
            mobile="M/14 Regular"
            color="text-secondary-title-color"
            className="mt-1 block px-5"
          >
            {description}
          </Text>

          <Button
            variant="outlineAccent"
            size="small"
            className="mt-5 w-full max-w-[15rem]"
            onClick={handleClick}
          >
            {buttonLabel}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
