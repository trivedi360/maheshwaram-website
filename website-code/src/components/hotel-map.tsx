import { hotel } from "@/content/site";

export function HotelMap() {
  return (
    <iframe
      title={`Google Maps location of ${hotel.name}`}
      src={hotel.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );
}
