import CtaCard from "@/src/components/cards/CtaCard";
import { Calendar } from "./calendar/Calendar";
import Text from "@/src/components/text/Text";

export default function CommunityHighlights() {
  return (
    <div className="w-full lg:max-w-[400px] flex flex-col items-center pt-10 lg:pt-4 lg:ml-8 lg:pl-8 lg:border-l border-[#2a2a2a]">
      <Text
        name="D/35 Semibold"
        mobile="M/24"
        color="text-[#e0e0e0]"
        className="w-full pb-5 lg:pt-3 lg:pb-0 text-center lg:text-start"
      >
        Community Highlights
      </Text>

      <div className="h-full w-full pt-0 sm:pt-4 flex flex-col gap-4 lg:gap-20 items-center">
        <Calendar />
        <div className="flex flex-col md:flex-row lg:flex-col gap-4 lg:gap-20 w-full justify-center items-center">
          <CtaCard
            title="Found an epic spot?"
            description="Share it with the community and help other skaters discover new locations"
            buttonLabel="Submit now"
            href="/form"
          />
          <CtaCard
            title="Do you like our work?"
            description="Help us keep the lights on and the spots flowing."
            buttonLabel="Support Us"
            href="https://buymeacoffee.com/skateSlovenija"
          />
        </div>
      </div>
    </div>
  );
}
