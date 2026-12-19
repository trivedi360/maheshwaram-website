import { hotel } from "@/content/site";

export function HotelMap({ preview = false }: { preview?: boolean }) {
  return (
    <iframe
      title={`Google Maps location of ${hotel.name}`}
      src={hotel.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer"
      tabIndex={preview ? -1 : undefined}
      aria-hidden={preview || undefined}
    />
  );
}
