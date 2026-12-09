import { hotel, siteCopy } from "@/content/site";

export function WhatsAppLink({ label = siteCopy.whatsappAction }: { label?: string }) {
  return (
    <a className="button-primary" href={hotel.whatsappUrl}>
      {label}
    </a>
  );
}
