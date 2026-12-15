import type { Metadata } from "next";
import Navbar from "../../components/navigation/Navbar";
import ShopCard, { Shop } from "@/src/components/cards/ShopCard";
import Text from "@/src/components/text/Text";

export const metadata: Metadata = {
  title: "Skateshops",
  description: "Skateshops in Slovenia: locations and opening hours.",
};

const shopsData: Shop[] = [
  {
    id: 1,
    name: "OBSEŠEN 92",
    location: "Trubarjeva 34, Ljubljana",
    openingHours: "Mon-Fri: 10 AM - 6 PM, Sat: 10 AM - 2 PM",
    imageUrl: "/images/obsesen1.jpg",
    description: "Your go-to spot for skate gear and apparel in Ljubljana.",
    url: "https://www.obsession.si",
  },
  {
    id: 2,
    name: "OBSEŠEN BOARDEL",
    location: "Glavni trg 3, Kranj",
    openingHours: "Mon-Sat: 9 AM - 7 PM",
    imageUrl: "/images/obsesen1.jpg",
    description: "Quality skateboards and streetwear, friendly staff.",
    url: "https://www.obsession.si",
  },
  {
    id: 3,
    name: "OBSEŠEN DOK 7",
    location: "Pristaniška 3, Koper",
    openingHours: "Tue-Fri: 11 AM - 5 PM, Sat: 10 AM - 3 PM",
    imageUrl: "/images/obsesen1.jpg",
    description: "Local shop for all your skateboarding needs.",
    url: "https://www.obsession.si",
  },
  {
    id: 4,
    name: "OBSEŠEN 07",
    location: "Gregorčičeva 13a, Ljubljana",
    openingHours: "Tue-Fri: 11 AM - 5 PM, Sat: 10 AM - 3 PM",
    imageUrl: "/images/obsesen1.jpg",
    description: "Local shop for all your skateboarding needs.",
    url: "https://www.obsession.si",
  },
  {
    id: 5,
    name: "OBSEŠEN MARIBOR",
    location: "Kneza Koclja 11, Maribor",
    openingHours: "Tue-Fri: 11 AM - 5 PM, Sat: 10 AM - 3 PM",
    imageUrl: "/images/obsesen1.jpg",
    description: "Local shop for all your skateboarding needs.",
    url: "https://www.obsession.si",
  },
  {
    id: 6,
    name: "1412 Skateshop",
    location: "Zagorje, Slovenia",
    openingHours: "Tue-Fri: 11 AM - 5 PM, Sat: 10 AM - 3 PM",
    imageUrl: "/images/1412.jpg",
    description: "Local shop for all your skateboarding needs.",
    url: "https://www.1412skateshop.si/",
  },
];

export default function SkateshopsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-main-background">
      <div className="flex w-full max-w-[1300px] items-center justify-center px-2 pb-4 pt-14 md:pb-0">
        <Text
          name="D/57 Semibold"
          mobile="M/33"
          color="text-main-title-color"
          className="md:pb-4"
        >
          Skateshops
        </Text>
      </div>

      <div className="grid w-full max-w-[1300px] grid-cols-1 place-items-center gap-x-4 gap-y-8 px-2 pb-20 md:grid-cols-2">
        {shopsData.map(
          ({ id, name, location, openingHours, description, url }) => (
            <ShopCard
              key={id}
              name={name}
              location={location}
              openingHours={openingHours}
              description={description}
              url={url}
            />
          ),
        )}
      </div>
    </div>
  );
}
