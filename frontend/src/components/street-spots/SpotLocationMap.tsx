import Button from "../buttons/Button";

interface SpotLocationMapProps {
  latitude: number;
  longitude: number;
  name?: string;
}

export default function SpotLocationMap({
  latitude,
  longitude,
  name = "Street spot",
}: SpotLocationMapProps) {
  const dLng = 0.008;
  const dLat = 0.005;
  const bbox = [
    longitude - dLng,
    latitude - dLat,
    longitude + dLng,
    latitude + dLat,
  ].join("%2C");

  const embedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;
  const googleLink = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

  return (
    <div className="flex flex-col gap-3">
      <iframe
        title={`Map showing ${name}`}
        src={embedSrc}
        loading="lazy"
        className="h-72 w-full rounded-xl border-0"
      />
      <div className="w-full flex justify-center">
        <Button variant="darkAccent">
          <a
            href={googleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm text-[#e8ff47] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff47]/60"
          >
            Open in Google Maps
          </a>
        </Button>
      </div>
    </div>
  );
}
