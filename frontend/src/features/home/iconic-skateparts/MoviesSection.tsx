"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import Text from "@/src/components/text/Text";

const videos = [
  { title: "Dean Gostimirovic - Damage", videoId: "g_xpOGeSCzk" },
  { title: "Igor Kragelj - Damage", videoId: "H4MpaPVKFTA" },
  { title: "Tomaž Šantl - Penzija", videoId: "SURFkGgum7M" },
  { title: "Marko Fogy Žumer - The Collapse Video", videoId: "ibWQXo7an8k" },
  { title: "Ali Jusović - Penzija", videoId: "NQXLTnmyVfw" },
  {
    title: "Dean Gostimirovic - Listen to Srečna mladina",
    videoId: "iGxzdUhzpwU",
  },
];

export default function MoviesSection() {
  return (
    <div className="mx-auto grid w-full grid-cols-1 gap-8 md:grid-cols-2">
      {videos.map((video) => (
        <div key={video.videoId}>
          <LiteYouTubeEmbed
            id={video.videoId}
            title={video.title}
            poster="hqdefault"
          />
          <Text
            name="D/24 Regular"
            color="text-[#888888]"
            className="mt-2 flex w-full justify-center"
          >
            {video.title}
          </Text>
        </div>
      ))}
    </div>
  );
}
