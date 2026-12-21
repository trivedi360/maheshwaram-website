import { HotelMap } from "@/components/hotel-map";
import type { Metadata } from "next";
import { ContactLinks } from "@/components/contact-links";
import { DirectionsLink } from "@/components/directions-link";
import { PropertyPhoto } from "@/components/property-photo";
import { SiteIcon } from "@/components/site-icon";
import { canShowGalleryPhoto, entrancePhoto } from "@/content/property-photos";
import { hotel } from "@/content/site";
import styles from "./location.module.css";

export const metadata: Metadata = {
  title: "Location & contact",
  description: `Find ${hotel.name} in ${hotel.location}, India, and get directions or contact reception by WhatsApp or email.`,
};

export default function LocationPage() {
  return (
    <section className={styles.page} aria-labelledby="location-title">
      <header className={styles.intro}>
        <div className={`site-container ${styles.heading}`}>
          <div>
            <p className="eyebrow"><SiteIcon name="pin" /> {hotel.location}, India</p>
            <h1 id="location-title" className="page-title">Location <em>&amp; contact</em></h1>
            <p>{hotel.name}</p>
          </div>
          <div className={styles.actions}>
            <DirectionsLink className="button-primary" label="Get Directions" />
          </div>
        </div>
      </header>
      <div className={`site-container ${styles.layout}`}>
        <div className={styles.map}>
          <HotelMap />
        </div>
        <section className={styles.contact} id="contact" aria-labelledby="contact-title">
          {canShowGalleryPhoto(entrancePhoto) && (
            <figure className={styles.entrance}>
              <PropertyPhoto photo={entrancePhoto} className={styles.photo}
                sizes="(max-width: 760px) 92vw, 35vw" />
              <figcaption>{entrancePhoto.caption}</figcaption>
            </figure>
          )}
          <div className={styles.channels}>
            <h2 id="contact-title" className="section-title">Get in <em>touch.</em></h2>
            <p>Ask reception about rooms, furnished flats or meeting space.</p>
            <ContactLinks />
          </div>
        </section>
      </div>
    </section>
  );
}
