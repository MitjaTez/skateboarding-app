"use client";

import Image from "next/image";

import skate from "../../../public/newbg2.webp";
import Text from "@/src/components/text/Text";
import TextAnimate from "@/src/components/text/TextAnimate";
import Button from "@/src/components/buttons/Button";

interface HeroProps {
  handleNavigate: (item: string) => void;
}

const HeroSection = ({ handleNavigate }: HeroProps) => {
  return (
    <div className="relative top-[-5rem] h-[35rem] sm:h-[60rem] w-full flex flex-col justify-center items-center text-center">
      <Image
        src={skate}
        alt="Hero background"
        fill
        priority
        sizes="100vw"
        className="object-cover brightness-50"
      />

      <div className="z-10 flex flex-col px-4">
        <Text
          name="D/70 Semibold"
          color="text-white"
          className="hidden sm:block"
        >
          <TextAnimate>WELCOME TO</TextAnimate> <br />
          <span className="pt-1">
            <TextAnimate>SKATEBOARDING SLOVENIA!</TextAnimate>
          </span>
        </Text>
        <Text name="M/24" color="text-white" className="block sm:hidden">
          WELCOME TO <br />
          SKATEBOARDING SLOVENIA!
        </Text>
        <Text
          name="D/24 Regular"
          color="text-white"
          className="hidden sm:block"
        >
          Discover, share, and explore the best skate spots.
        </Text>
        <Text
          name="M/16 Regular"
          color="text-white"
          className="block sm:hidden pt-1"
        >
          Discover, share, and explore the best skate spots.
        </Text>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-4">
          <Button
            onClick={() => handleNavigate("streetspots")}
            size="medium"
            variant="darkAccent"
          >
            <Text name="D/20 Regular" color="text-accent">
              Explore Street Spots
            </Text>
          </Button>
          <Button
            onClick={() => handleNavigate("skateparks")}
            size="medium"
            variant="darkAccent"
          >
            <Text name="D/20 Regular" color="text-accent">
              Explore Skateparks
            </Text>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
