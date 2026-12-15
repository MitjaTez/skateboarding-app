import Text from "@/src/components/text/Text";
import MoviesSection from "./MoviesSection";

export default function IconicSkateparts() {
  return (
    <div className="mb-20 w-full max-w-[1400px] sm:pb-10">
      <hr className="mb-20 w-full border-[#2a2a2a]" />

      <div className="mb-4 flex max-w-[800px] flex-col">
        <Text
          name="D/32 Regular"
          mobile="M/24"
          color="text-[#e0e0e0]"
          className="block px-4 text-center md:px-0 md:text-start"
        >
          Iconic Slovenian Skateboarding video parts
        </Text>
        <Text
          name="D/16 Regular"
          mobile="M/14 Regular"
          color="text-[#888888]"
          className="block pt-2 text-center md:text-start"
        >
          A tribute to the most memorable video parts that shaped
          Slovenia&apos;s skateboarding scene.
        </Text>
      </div>

      <div className="pt-4">
        <MoviesSection />
      </div>
    </div>
  );
}
