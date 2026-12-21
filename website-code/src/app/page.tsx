import type { Metadata } from "next";
import { ContactLinks } from "@/components/contact-links";
import { entrancePhoto } from "@/content/property-photos";
import { HotelMap } from "@/components/hotel-map";
import { facilityStops, place } from "@/content/facilities";
import { FacilitiesTour } from "./facilities-tour";
import { LoadingLink } from "@/components/loading-link";
import { PropertyPhoto } from "@/components/property-photo";
import { stays } from "@/content/stays";
import { SiteIcon } from "@/components/site-icon";
import { Arrival } from "./arrival";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { accommodation, hotel, sitePages } from "@/content/site";
import { HotelGallery, GuestStories, Destinations } from "./home-features";
import { SplitReveal } from "./split-reveal";
import { HeroPhotos } from "./hero-photos";
import styles from "./homepage.module.css";

export const metadata: Metadata = {
  description: `Explore rooms, fully furnished ${accommodation.flatLayout} flats and facilities at ${hotel.name} in ${hotel.location}. Enquire directly on WhatsApp.`,
};

export default function Home() {
  return (
    <>
      <SplitReveal>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={`site-container ${styles.heroInner}`}>
            <div className={styles.heroCopy} data-reveal-copy>
              <p className={`eyebrow ${styles.heroBrand}`}>{hotel.name}</p>
              <h1 className="page-title" id="home-title">Make yourself{" "}
                <em>at home.
                  <svg viewBox="0 0 320 22" aria-hidden="true" fill="none">
                    <path d="M2 18 Q134 -7 316 13 Q163 1 55 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </em></h1>
              <p className={styles.heroLead}>
                Settle into a guest room or a furnished flat in {hotel.location}. Enquire directly with the hotel.
              </p>
              <div className={styles.actions}>
                <WhatsAppLink className={styles.primaryAction} />
                <LoadingLink className="text-link" href={sitePages.stay.href}>
                  Explore accommodation <SiteIcon name="arrow" />
                </LoadingLink>
              </div>
            </div>
            <HeroPhotos />
          </div>
        </section>
      </SplitReveal>

      <Arrival />

      <section className={styles.accommodation} aria-labelledby="accommodation-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title" id="accommodation-title">Rooms <em>&amp; flats.</em></h2>
            <LoadingLink className={`button-primary ${styles.exploreStay}`} href={sitePages.stay.href}>
              Explore accommodation <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <div className={styles.stayGrid}>
            {stays.map(({ id, title, photos, description }) => (
              <div key={id} className={styles.stayPreview}>
                <LoadingLink className={styles.stayLink} href={`${sitePages.stay.href}#${id}`}>
                  <PropertyPhoto photo={photos[0]} className={styles.roomPhoto}
                    sizes="(min-width: 48rem) 30vw, 90vw" />
                  <div className={styles.stayDetails}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span className={`text-link ${styles.stayAction}`}>Explore stay <SiteIcon name="arrow" /></span>
                  </div>
                </LoadingLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FacilitiesTour facilities={facilityStops} credit={{
        file: place.file, author: place.author, license: place.license, licensePath: place.licensePath,
      }} />

      <HotelGallery />
      <Destinations />
      <GuestStories />

      <section className={styles.location} aria-labelledby="location-title">
        <div className="site-container">
          <div className={styles.locationHeading}>
            <h2 className="section-title" id="location-title">Find us in <em>Sitamarhi.</em></h2>
            <a className={styles.directions} href={hotel.directionsUrl}>
              <SiteIcon name="pin" /> Get Directions <SiteIcon name="external" />
            </a>
          </div>
          <div className={styles.locationInner}>
            <div className={styles.map}>
              <HotelMap />
            </div>
            <div className={styles.reception}>
              <div className={styles.entrance}>
                <PropertyPhoto photo={entrancePhoto} className={styles.entrancePhoto}
                  sizes="(max-width: 900px) 92vw, 36vw" />
                <h3>{hotel.name}</h3>
                <p>{hotel.location}, India</p>
              </div>
              <ContactLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
