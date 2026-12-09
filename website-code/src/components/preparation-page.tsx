import { hotel, siteCopy } from "@/content/site";
import { WhatsAppLink } from "./whatsapp-link";

export function PreparationPage({
  title,
  message = siteCopy.pagePreparation,
}: {
  title: string;
  message?: string;
}) {
  return (
    <section className="site-container preparation-section" aria-labelledby="page-title">
      <div className="preparation-panel">
        <p className="preparation-location">{hotel.location}</p>
        <h1 id="page-title" className="preparation-title">
          {title}
        </h1>
        <p className="preparation-message">{message}</p>
        <WhatsAppLink />
      </div>
    </section>
  );
}
