import { hotel } from "@/content/site";
import { SiteIcon } from "./site-icon";

export function WhatsAppLink({ label = "Enquire on WhatsApp" }: { label?: string }) {
  return (
    <a className="button-primary" href={hotel.whatsappUrl}>
      {label}
      <SiteIcon name="arrow" />
    </a>
  );
}
