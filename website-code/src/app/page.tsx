import type { Metadata } from "next";
import Link from "next/link";
import { FacilityList } from "@/components/facility-list";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { StayTimes } from "@/components/stay-times";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { propertyPhotos } from "@/content/property-photos";
import { accommodation, hotel, sitePages } from "@/content/site";
import styles from "./homepage.module.css";

export const metadata: Metadata = {
  description: `Explore rooms, fully furnished ${accommodation.flatLayout} flats and facilities at ${hotel.name} in ${hotel.location}. Enquire directly on WhatsApp.`,
};

const gallery = [
  { photo: propertyPhotos.livingArea, caption: "Living area", sizes: "(min-width: 85rem) 45rem, (min-width: 48rem) 50vw, 90vw" },
  { photo: propertyPhotos.bedroom, caption: "Bedroom", sizes: "(min-width: 85rem) 32rem, (min-width: 48rem) 40vw, 43vw" },
  { photo: propertyPhotos.bedroomDetail, caption: "Bedroom details", sizes: "(min-width: 85rem) 32rem, (min-width: 48rem) 40vw, 43vw" },
];

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`site-container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">{hotel.name}</p>
            <h1 className="page-title" id="home-title">Your stay in <em>Sitamarhi.</em></h1>
            <p className={styles.heroLead}>
              Choose a room or a fully furnished {accommodation.flatLayout} flat. Enquire directly with the hotel to plan your stay.
            </p>
            <div className={styles.actions}>
              <WhatsAppLink />
              <Link className="text-link" href={sitePages.stay.href}>
                Explore accommodation <SiteIcon name="arrow" />
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <PropertyPhoto
              photo={propertyPhotos.hero}
              className={styles.heroPhoto}
              sizes="(min-width: 85rem) 44rem, (min-width: 48rem) 51vw, 90vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.introduction} aria-labelledby="about-title">
        <ScrollReveal className="site-container" effect="fade">
          <h2 className="section-title" id="about-title">Welcome to <em>Maheshwaram Palace.</em></h2>
          <span className={styles.ornament} aria-hidden="true" />
          <p>
            {hotel.name} offers rooms and fully furnished flats in {hotel.location}.
            Parking, a lift, and a reception/help desk are available at the property.
          </p>
        </ScrollReveal>
      </section>

      <section className={styles.accommodation} aria-labelledby="accommodation-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title" id="accommodation-title">Rooms <em>&amp; flats.</em></h2>
            <Link className="button-outline" href={sitePages.stay.href}>
              Explore accommodation <SiteIcon name="arrow" />
            </Link>
          </div>
          <div className={styles.stayGrid}>
            <article className={styles.roomCard}>
              <ScrollReveal stagger slow>
                <PropertyPhoto
                  photo={propertyPhotos.room}
                  className={styles.roomPhoto}
                  sizes="(min-width: 85rem) 42rem, (min-width: 48rem) 49vw, 90vw"
                />
                <div className={styles.stayDetails}>
                  <h3>Rooms</h3>
                  <p>{accommodation.rooms} guest rooms</p>
                </div>
              </ScrollReveal>
            </article>
            <article className={styles.flatCard}>
              <ScrollReveal stagger slow>
                <PropertyPhoto
                  photo={propertyPhotos.flat}
                  className={styles.flatPhoto}
                  sizes="(min-width: 85rem) 34rem, (min-width: 48rem) 39vw, 90vw"
                />
                <div className={styles.stayDetails}>
                  <h3>Fully furnished flats</h3>
                  <p>{accommodation.flats} flats · {accommodation.flatLayout} per flat</p>
                  <p>Up to {accommodation.maxGuestsPerFlat} guests per flat</p>
                </div>
              </ScrollReveal>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.facilities} aria-labelledby="facilities-title">
        <div className={`site-container ${styles.facilitiesInner}`}>
          <div className={styles.facilitiesCopy}>
            <ScrollReveal className={styles.facilitiesReveal} effect="fade" stagger>
              <h2 className="section-title" id="facilities-title">Facilities <em>&amp; amenities.</em></h2>
              <FacilityList />
            </ScrollReveal>
            <Link className="text-link" href={sitePages.facilities.href}>
              View facilities <SiteIcon name="arrow" />
            </Link>
          </div>
          <figure>
            <PropertyPhoto
              photo={propertyPhotos.kitchen}
              className={styles.kitchenPhoto}
              sizes="(min-width: 85rem) 34rem, (min-width: 48rem) 40vw, 90vw"
            />
            <figcaption>Kitchen at the property</figcaption>
          </figure>
        </div>
      </section>

      <section className={`dark-panel ${styles.highlights}`} aria-labelledby="highlights-title">
        <ScrollReveal className={`site-container ${styles.highlightsInner}`} effect="fade">
          <div>
            <h2 className="section-title" id="highlights-title">Plan your <em>arrival.</em></h2>
            <p>Guests can also enquire with the hotel about using the meeting space.</p>
          </div>
          <StayTimes />
        </ScrollReveal>
      </section>

      <section className={styles.gallery} aria-labelledby="photo-preview-title">
        <div className="site-container">
          <h2 className="section-title" id="photo-preview-title">A look <em>inside.</em></h2>
          <div className={styles.galleryGrid}>
            {gallery.map(({ photo, caption, sizes }) => (
              <figure key={photo.src}>
                <PropertyPhoto photo={photo} className={styles.galleryPhoto} sizes={sizes} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.location} aria-labelledby="location-title">
        <ScrollReveal className={`site-container ${styles.locationInner}`} effect="fade" stagger>
          <div className={styles.locationArt} aria-hidden="true">
            <SiteIcon name="pin" />
          </div>
          <div className={styles.locationCopy}>
            <h2 className="section-title" id="location-title">Find us in <em>Sitamarhi.</em></h2>
            <p>{hotel.location}, India</p>
            <div className={styles.actions}>
              <Link className="button-outline" href={sitePages.location.href}>Explore location</Link>
              <a className="text-link" href={hotel.directionsUrl}>
                Get directions on Google Maps <SiteIcon name="external" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className={`dark-panel ${styles.enquiry}`} aria-labelledby="enquiry-title">
        <ScrollReveal className={`site-container ${styles.enquiryInner}`} effect="fade">
          <div>
            <h2 className="section-title" id="enquiry-title">Enquire about <em>your stay.</em></h2>
            <p>Contact the hotel about rooms, furnished flats or the meeting space.</p>
          </div>
          <div className={styles.actions}>
            <WhatsAppLink />
            <Link className="button-outline" href={sitePages.contact.href}>Contact the hotel</Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
