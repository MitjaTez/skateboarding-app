"use client";

import Text from "@/src/components/text/Text";
import LatestSpotCard from "../../components/cards/LatestSpotCard";
import {
  useFetchLatestStreet,
  useFetchLatestSkatepark,
} from "../../services/latest-spots-service";

const LatestSpots = () => {
  const street = useFetchLatestStreet();
  const park = useFetchLatestSkatepark();

  return (
    <div>
      <div className="h-full w-full flex flex-col md:flex-row justify-between gap-10">
        <div className="w-full flex flex-col justify-center items-center gap-2">
          <Text name="D/32 Regular" mobile="M/24" color="text-[#e0e0e0]">
            Latest Streetspot
          </Text>

          <LatestSpotCard
            {...street}
            href={`/streetspots/${street.data?.id}`}
            errorText="Failed to load latest spot"
            from="left"
          />
        </div>

        <div className="w-full flex flex-col justify-center items-center gap-2">
          <Text name="D/32 Regular" mobile="M/24" color="text-[#e0e0e0]">
            Latest Skatepark
          </Text>

          <LatestSpotCard
            {...park}
            href={`/skateparks/${park.data?.id}`}
            errorText="Failed to load latest skatepark"
            from="right"
          />
        </div>
      </div>
    </div>
  );
};

export default LatestSpots;
