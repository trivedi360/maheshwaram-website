import { hotel } from "@/content/site";
import { SiteIcon } from "./site-icon";

export function WhatsAppLink({
  label = "Enquire on WhatsApp",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a className={className ? `button-primary ${className}` : "button-primary"} href={hotel.whatsappUrl}>
      {label}
      <SiteIcon name="arrow" />
    </a>
  );
}
