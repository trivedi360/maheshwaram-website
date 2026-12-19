import { hotel } from "@/content/site";
import { SiteIcon } from "./site-icon";

const contacts = [
  { label: "WhatsApp", detail: hotel.whatsappNumber, href: hotel.whatsappUrl, icon: "chat" },
  { label: "Call", detail: hotel.phoneNumber, href: hotel.phoneUrl, icon: "phone" },
  { label: "Instagram", detail: hotel.instagramHandle, href: hotel.instagramUrl, icon: "instagram" },
  { label: "Email", detail: hotel.email, href: hotel.emailUrl, icon: "email" },
] as const;

export function ContactLinks() {
  return (
    <address className="contact-links">
      {contacts.map(({ label, detail, href, icon }) => (
        <a key={label} href={href}>
          <span><SiteIcon name={icon} /></span>
          <div><strong>{label}</strong>{detail}</div>
          <SiteIcon name="external" />
        </a>
      ))}
    </address>
  );
}
