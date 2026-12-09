import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { accommodation, facilities, hotel, sitePages, stayTimes } from "@/content/site";
import styles from "./homepage.module.css";

export const metadata: Metadata = {
  description: `Explore rooms, fully furnished ${accommodation.flatLayout} flats and facilities at ${hotel.name} in ${hotel.location}. Enquire directly on WhatsApp.`,
};

const stayPhotoSizes =
  "(min-width: 82rem) 38rem, (min-width: 40rem) 46vw, calc(100vw - max(2.5rem, 8vw))";

const galleryPhotos = [
  {
    src: "/assets/images/rooms/03_Living_Room_TV_Area.webp",
    alt: "Living area with sofas, round tables and a wood-panelled television wall",
    caption: "Living area",
    sizes: "(min-width: 82rem) 25rem, (min-width: 48rem) 30vw, calc(100vw - max(2.5rem, 8vw))",
  },
  {
    src: "/assets/images/rooms/01_Luxury_Bedroom_01.webp",
    alt: "Bedroom with white bedding, a blue panelled wall and a ceiling fan",
    caption: "Bedroom",
    sizes: "(min-width: 82rem) 25rem, (min-width: 48rem) 30vw, 44vw",
  },
  {
    src: "/assets/images/rooms/05_Luxury_Bedroom_03.webp",
    alt: "Bed with a beige runner and three framed botanical prints to one side",
    caption: "Bedroom details",
    sizes: "(min-width: 82rem) 25rem, (min-width: 48rem) 30vw, 44vw",
  },
];

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`site-container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.hotelName}>{hotel.name}</p>
            <h1 id="home-title">
              Your stay in <span>Sitamarhi</span>
            </h1>
            <p className={styles.heroLead}>
              Choose a room or a fully furnished {accommodation.flatLayout} flat.
              Enquire directly with the hotel to plan your stay.
            </p>
            <div className={`${styles.actions} ${styles.inverseActions}`}>
              <WhatsAppLink />
              <Link className={styles.outlineLink} href={sitePages.stay.href}>
                Explore accommodation
              </Link>
            </div>
          </div>

          <div className={`${styles.photoFrame} ${styles.heroPhoto}`}>
            <Image
              src="/assets/images/living-room/08_Living_Room_Wide_Angle.webp"
              alt="Hotel living area with brown and beige sofas, a television and warm ceiling lighting"
              sizes="(min-width: 82rem) 35rem, (min-width: 48rem) 43vw, calc(100vw - max(2.5rem, 8vw))"
              fill
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className={styles.introduction} aria-labelledby="about-title">
        <div className={`site-container ${styles.introductionInner}`}>
          <h2 id="about-title" className={styles.sectionTitle}>About the hotel</h2>
          <p>
            {hotel.name} offers rooms and fully furnished flats in {hotel.location}.
            Parking, a lift, and a reception/help desk are available at the property.
          </p>
        </div>
      </section>

      <section className={styles.accommodation} aria-labelledby="accommodation-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <h2 id="accommodation-title" className={styles.sectionTitle}>Accommodation</h2>
            <Link className={styles.outlineLink} href={sitePages.stay.href}>
              Explore accommodation
            </Link>
          </div>
          <div className={styles.stayGrid}>
            <article className={styles.stayCard}>
              <div className={`${styles.photoFrame} ${styles.stayPhoto}`}>
                <Image
                  src="/assets/images/rooms/04_Luxury_Bedroom_02.webp"
                  alt="Guest room with white bedding and a dark accent wall with gold trim"
                  sizes={stayPhotoSizes}
                  fill
                  loading="lazy"
                />
              </div>
              <div className={styles.stayDetails}>
                <h3>Rooms</h3>
                <p className={styles.stayCount}><strong>{accommodation.rooms}</strong> rooms</p>
              </div>
            </article>
            <article className={`${styles.stayCard} ${styles.flatCard}`}>
              <div className={`${styles.photoFrame} ${styles.stayPhoto}`}>
                <Image
                  src="/assets/images/living-room/02_Living_Room_Main.webp"
                  alt="Furnished flat living room with sofas and a round coffee table"
                  sizes={stayPhotoSizes}
                  fill
                  loading="lazy"
                />
              </div>
              <div className={styles.stayDetails}>
                <h3>Fully furnished flats</h3>
                <p className={styles.stayCount}><strong>{accommodation.flats}</strong> flats</p>
                <p className={styles.flatDetails}>
                  {accommodation.flatLayout} per flat · Up to {accommodation.maxGuestsPerFlat} guests per flat
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.facilities} aria-labelledby="facilities-title">
        <div className={`site-container ${styles.facilitiesInner}`}>
          <div className={styles.sectionHeading}>
            <h2 id="facilities-title" className={styles.sectionTitle}>Facilities &amp; amenities</h2>
            <Link className={styles.outlineLink} href={sitePages.facilities.href}>
              View facilities
            </Link>
            <ul className={styles.facilityList} role="list">
              {facilities.map((facility) => <li key={facility}>{facility}</li>)}
            </ul>
          </div>
          <figure>
            <div className={`${styles.photoFrame} ${styles.kitchenPhoto}`}>
              <Image
                src="/assets/images/kitchen/06_Modern_Kitchen.webp"
                alt="Kitchen counter with a stovetop, pale cabinetry and under-cabinet lighting"
                sizes="(min-width: 82rem) 39rem, (min-width: 48rem) 47vw, calc(100vw - max(2.5rem, 8vw))"
                fill
                loading="lazy"
              />
            </div>
            <figcaption className={styles.photoCaption}>Kitchen at the property</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.highlights} aria-labelledby="highlights-title">
        <div className={`site-container ${styles.highlightsInner}`}>
          <div className={styles.meetings}>
            <h2 id="highlights-title" className={styles.sectionTitle}>Stay highlights</h2>
            <h3>Meeting space</h3>
            <p>A meeting space is available. Enquire with the hotel for details.</p>
          </div>
          <dl className={styles.stayTimes}>
            <div>
              <dt>Check-in</dt>
              <dd><time dateTime={stayTimes.checkIn.time}>{stayTimes.checkIn.label}</time></dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd><time dateTime={stayTimes.checkOut.time}>{stayTimes.checkOut.label}</time></dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="photo-preview-title">
        <div className="site-container">
          <h2 id="photo-preview-title" className={styles.sectionTitle}>A look inside</h2>
          <div className={styles.galleryGrid}>
            {galleryPhotos.map(({ src, alt, caption, sizes }) => (
              <figure key={src}>
                <div className={`${styles.photoFrame} ${styles.galleryPhoto}`}>
                  <Image src={src} alt={alt} sizes={sizes} fill loading="lazy" />
                </div>
                <figcaption className={styles.photoCaption}>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.location} aria-labelledby="location-title">
        <div className={`site-container ${styles.locationInner}`}>
          <div className={styles.locationArt} aria-hidden="true">
            <div className={styles.locationPin} />
          </div>
          <div className={styles.locationCopy}>
            <h2 id="location-title" className={styles.sectionTitle}>Find us in Sitamarhi</h2>
            <p>{hotel.location}, India</p>
            <div className={styles.actions}>
              <Link className={styles.outlineLink} href={sitePages.location.href}>
                Explore location
              </Link>
              <a className={styles.textLink} href={hotel.directionsUrl}>
                Get directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.enquiry} aria-labelledby="enquiry-title">
        <div className={`site-container ${styles.enquiryInner}`}>
          <div>
            <h2 id="enquiry-title" className={styles.sectionTitle}>Enquire about your stay</h2>
            <p>Contact the hotel about rooms, furnished flats or the meeting space.</p>
          </div>
          <div className={`${styles.actions} ${styles.inverseActions}`}>
            <WhatsAppLink />
            <Link className={styles.outlineLink} href={sitePages.contact.href}>
              Contact the hotel
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
