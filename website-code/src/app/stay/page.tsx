import type { Metadata } from "next";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StayTimes } from "@/components/stay-times";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { propertyPhotos } from "@/content/property-photos";
import { accommodation, hotel, sitePages } from "@/content/site";
import styles from "../inner-pages.module.css";

export const metadata: Metadata = {
  title: sitePages.stay.label,
  description: `Explore ${accommodation.rooms} rooms and ${accommodation.flats} fully furnished ${accommodation.flatLayout} flats at ${hotel.name}.`,
};

const photoSizes = "(min-width: 85rem) 42rem, (min-width: 48rem) 52vw, 92vw";

export default function StayPage() {
  return (
    <>
      <section className={styles.stayOpening} aria-labelledby="stay-title">
        <div className={`site-container ${styles.stayIntro}`}>
          <div>
            <p className="eyebrow">{hotel.location}</p>
            <h1 id="stay-title" className="page-title">Find your <em>stay.</em></h1>
          </div>
          <p>Choose a room or a fully furnished {accommodation.flatLayout} flat. Enquire with the hotel for rates and availability.</p>
        </div>
      </section>
      <section className={`site-container ${styles.stayFeatures}`} aria-label="Accommodation options">
        <article id="rooms" aria-labelledby="stay-rooms-title" tabIndex={-1}>
          <ScrollReveal className={styles.stayFeature} stagger slow>
            <PropertyPhoto photo={propertyPhotos.room} className={styles.roomPhoto} sizes={photoSizes} priority />
            <div className={styles.stayFeatureCopy}>
              <h2 className="section-title" id="stay-rooms-title">Rooms</h2>
              <p>The hotel has {accommodation.rooms} guest rooms. Ask the hotel about a room for your dates.</p>
              <WhatsAppLink label="Enquire about rooms" />
            </div>
          </ScrollReveal>
        </article>
        <article id="flats" aria-labelledby="stay-flats-title" tabIndex={-1}>
          <ScrollReveal className={`${styles.stayFeature} ${styles.flatFeature}`} stagger slow>
            <PropertyPhoto photo={propertyPhotos.flat} className={styles.flatPhoto} sizes={photoSizes} />
            <div className={styles.stayFeatureCopy}>
              <h2 className="section-title" id="stay-flats-title">Furnished flats</h2>
              <p>All {accommodation.flats} flats are fully furnished {accommodation.flatLayout} units. Each flat accommodates up to {accommodation.maxGuestsPerFlat} guests.</p>
              <WhatsAppLink label="Enquire about flats" />
            </div>
          </ScrollReveal>
        </article>
      </section>
      <section className={`dark-panel ${styles.arrival}`} aria-labelledby="arrival-title">
        <div className={`site-container ${styles.arrivalInner}`}>
          <h2 id="arrival-title" className="section-title">Plan your arrival</h2>
          <StayTimes />
        </div>
      </section>
    </>
  );
}
