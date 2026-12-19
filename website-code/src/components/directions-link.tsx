import { hotel } from "@/content/site";
import { SiteIcon } from "./site-icon";

export function DirectionsLink({
  className,
  label = "Get directions on Google Maps",
}: {
  className: "button-primary" | "text-link";
  label?: string;
}) {
  return (
    <a className={className} href={hotel.directionsUrl}>
      {label} <SiteIcon name="external" />
    </a>
  );
}
