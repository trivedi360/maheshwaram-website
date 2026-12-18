import type { Metadata } from "next";
import { DirectionsLink } from "@/components/directions-link";
import { FacilitiesTour } from "./facilities-tour";
import { LoadingLink } from "@/components/loading-link";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { Arrival } from "./arrival";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  canShowGalleryPhoto,
  entrancePhoto,
  homepagePhotos,
  propertyPhotos,
} from "@/content/property-photos";
import { accommodation, hotel, sitePages } from "@/content/site";
import { HotelGallery, GuestStories, Destinations } from "./home-features";
import { HeroPhotos } from "./hero-photos";
import styles from "./homepage.module.css";

export const metadata: Metadata = {
  description: `Explore rooms, fully furnished ${accommodation.flatLayout} flats and facilities at ${hotel.name} in ${hotel.location}. Enquire directly on WhatsApp.`,
};

const stays = [
  { name: "Signature Room", photo: propertyPhotos.room, detail: "King-size bed and a sofa for relaxing." },
  { name: "Deluxe Room", photo: homepagePhotos.roomDetails[0], detail: "A queen-size bed for couples." },
  { name: "Fully Furnished Flats", photo: propertyPhotos.flat, detail: "Two bedrooms and a kitchen for family stays." },
];

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`site-container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={`eyebrow ${styles.heroBrand}`}>{hotel.name}</p>
            <h1 className="page-title" id="home-title">Make yourself <em>at home.</em></h1>
            <p className={styles.heroLead}>
              Guest rooms and fully furnished {accommodation.flatLayout} flats in {hotel.location}.
              Enquire directly with the hotel to plan your stay.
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

      <Arrival />

      <section className={styles.accommodation} aria-labelledby="accommodation-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title" id="accommodation-title">Rooms <em>&amp; flats.</em></h2>
            <LoadingLink className="button-outline" href={sitePages.stay.href}>
              Explore accommodation <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <div className={styles.stayGrid}>
            {stays.map(({ name, photo, detail }) => (
              <ScrollReveal key={name} effect="rise" slow>
                <LoadingLink className={styles.stayLink} href={sitePages.stay.href}>
                  <PropertyPhoto photo={photo} className={styles.roomPhoto}
                    sizes="(min-width: 48rem) 30vw, 90vw" />
                  <div className={styles.stayDetails}>
                    <h3>{name}</h3>
                    <p>{detail}</p>
                    <span className={`text-link ${styles.stayAction}`}>Explore stay <SiteIcon name="arrow" /></span>
                  </div>
                </LoadingLink>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FacilitiesTour />

      <HotelGallery />
      {process.env.NEXT_PUBLIC_SAMPLE_REVIEWS === "true" && <GuestStories />}
      <Destinations />

      <section className={styles.location} aria-labelledby="location-title">
        <div className={`site-container ${styles.locationInner}`}>
          {canShowGalleryPhoto(entrancePhoto) ? (
            <PropertyPhoto
              photo={entrancePhoto}
              className={styles.locationPhoto}
              sizes="(min-width: 85rem) 31rem, (min-width: 48rem) 40vw, 90vw"
            />
          ) : (
            <div className={styles.locationArt} aria-hidden="true">
              <SiteIcon name="pin" />
            </div>
          )}
          <div className={styles.locationCopy}>
            <h2 className="section-title" id="location-title">Find us in <em>Sitamarhi.</em></h2>
            <p>{hotel.location}, India</p>
            <div className={styles.actions}>
              <LoadingLink className="button-outline" href={sitePages.location.href}>Explore location</LoadingLink>
              <DirectionsLink className="text-link" />
            </div>
          </div>
        </div>
      </section>

      <section className={`dark-panel ${styles.enquiry}`} aria-labelledby="enquiry-title">
        <div className={`site-container ${styles.enquiryInner}`}>
          <div>
            <h2 className="section-title" id="enquiry-title">Enquire about <em>your stay.</em></h2>
            <p>Contact the hotel about rooms, furnished flats or the meeting space.</p>
          </div>
          <div className={styles.actions}>
            <WhatsAppLink className={styles.primaryAction} />
            <LoadingLink className="button-outline" href={sitePages.contact.href}>Contact the hotel</LoadingLink>
          </div>
        </div>
      </section>
    </>
  );
}
