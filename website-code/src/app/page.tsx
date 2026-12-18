import type { Metadata } from "next";
import { DirectionsLink } from "@/components/directions-link";
import { FacilityList } from "@/components/facility-list";
import { LoadingLink } from "@/components/loading-link";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { StayTimes } from "@/components/stay-times";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  canShowGalleryPhoto,
  entrancePhoto,
  getVisibleGalleryGroups,
  homepagePhotos,
  propertyPhotos,
} from "@/content/property-photos";
import { accommodation, hotel, sitePages } from "@/content/site";
import styles from "./homepage.module.css";

export const metadata: Metadata = {
  description: `Explore rooms, fully furnished ${accommodation.flatLayout} flats and facilities at ${hotel.name} in ${hotel.location}. Enquire directly on WhatsApp.`,
};

export default function Home() {
  const galleryPreview = getVisibleGalleryGroups()
    .map(({ photos }) => photos.find(({ src }) => src !== entrancePhoto.src))
    .filter((photo) => photo !== undefined)
    .slice(0, 3);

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
          <figure className={styles.heroVisual}>
            <PropertyPhoto
              photo={propertyPhotos.hero}
              className={styles.heroPhoto}
              sizes="(min-width: 90rem) 44rem, (min-width: 48rem) 49vw, 86vw"
              priority
            />
            <figcaption>Sitting area at the hotel</figcaption>
          </figure>
        </div>
      </section>

      <section className={`dark-panel ${styles.introduction}`} aria-labelledby="about-title">
        <div className={`site-container ${styles.introductionInner}`}>
          <div className={styles.introductionCopy}>
            <h2 className="section-title" id="about-title">A welcome in <em>Sitamarhi.</em></h2>
            <p>
              At {hotel.name} in {hotel.location}, you can choose from {accommodation.rooms} guest rooms and{" "}
              {accommodation.flats} fully furnished {accommodation.flatLayout} flats. Take a look around the hotel
              and find a place to settle in during your visit.
            </p>
            <LoadingLink className="text-link" href={sitePages.gallery.href}>
              Take a look around <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          {canShowGalleryPhoto(homepagePhotos.reception) && (
            <ScrollReveal className={styles.introductionFrame} effect="fade" slow>
              <PropertyPhoto
                photo={homepagePhotos.reception}
                className={styles.introductionPhoto}
                sizes="(min-width: 85rem) 37rem, (min-width: 48rem) 43vw, 88vw"
              />
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className={styles.accommodation} aria-labelledby="accommodation-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <h2 className="section-title" id="accommodation-title">Rooms <em>&amp; flats.</em></h2>
            <LoadingLink className="button-outline" href={sitePages.stay.href}>
              Explore accommodation <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <div className={styles.stayGrid}>
            <article>
              <LoadingLink
                className={styles.stayLink}
                href={sitePages.stay.href}
                aria-labelledby="explore-rooms-label"
                aria-describedby="home-rooms-description"
              >
                <ScrollReveal effect="fade" slow>
                  <PropertyPhoto
                    photo={propertyPhotos.room}
                    className={styles.roomPhoto}
                    sizes="(min-width: 85rem) 42rem, (min-width: 48rem) 49vw, 90vw"
                  />
                </ScrollReveal>
                <div className={styles.stayDetails}>
                  <h3>Rooms</h3>
                  <p id="home-rooms-description">{accommodation.rooms} guest rooms</p>
                  <span className={`text-link ${styles.stayAction}`} id="explore-rooms-label">
                    Explore Rooms <SiteIcon name="arrow" />
                  </span>
                </div>
              </LoadingLink>
            </article>
            <article className={styles.flatCard}>
              <LoadingLink
                className={styles.stayLink}
                href={sitePages.stay.href}
                aria-labelledby="explore-flats-label"
                aria-describedby="home-flats-description"
              >
                <ScrollReveal className={styles.flatImages} effect="fade" slow>
                  <PropertyPhoto
                    photo={propertyPhotos.flat}
                    className={styles.flatPhoto}
                    sizes="(min-width: 85rem) 34rem, (min-width: 48rem) 39vw, 90vw"
                  />
                  {canShowGalleryPhoto(homepagePhotos.flatDetail) && (
                    <PropertyPhoto
                      photo={homepagePhotos.flatDetail}
                      className={styles.flatDetailPhoto}
                      sizes="(min-width: 85rem) 10rem, (min-width: 48rem) 12vw, 27vw"
                    />
                  )}
                </ScrollReveal>
                <div className={styles.stayDetails}>
                  <h3>Fully furnished flats</h3>
                  <div id="home-flats-description">
                    <p>{accommodation.flats} flats · {accommodation.flatLayout} per flat</p>
                    <p>Up to {accommodation.maxGuestsPerFlat} guests per flat</p>
                  </div>
                  <span className={`text-link ${styles.stayAction}`} id="explore-flats-label">
                    Explore Flats <SiteIcon name="arrow" />
                  </span>
                </div>
              </LoadingLink>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.facilities} aria-labelledby="facilities-title">
        <div className={`site-container ${styles.facilitiesInner}`}>
          <div className={styles.facilitiesCopy}>
            <h2 className="section-title" id="facilities-title">Facilities <em>&amp; amenities.</em></h2>
            <FacilityList />
            <LoadingLink className="text-link" href={sitePages.facilities.href}>
              View facilities <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          <figure>
            <ScrollReveal effect="fade" slow>
              <PropertyPhoto
                photo={propertyPhotos.kitchen}
                className={styles.kitchenPhoto}
                sizes="(min-width: 85rem) 33rem, (min-width: 48rem) 39vw, 90vw"
              />
            </ScrollReveal>
            <figcaption>Kitchen at the property</figcaption>
          </figure>
        </div>
      </section>

      <section className={`dark-panel ${styles.highlights}`} aria-labelledby="highlights-title">
        <div className={`site-container ${styles.highlightsInner}`}>
          <div>
            <h2 className="section-title" id="highlights-title">Plan your <em>arrival.</em></h2>
            <p>Guests can also enquire with the hotel about using the meeting space.</p>
          </div>
          <StayTimes />
        </div>
      </section>

      <section className={styles.gallery} aria-labelledby="photo-preview-title">
        <div className="site-container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title" id="photo-preview-title">Gallery</h2>
              <p>Take a closer look at the hotel’s exterior, rooms and shared spaces.</p>
            </div>
            <LoadingLink className="button-outline" href={sitePages.gallery.href}>
              Explore the gallery <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
          {galleryPreview.length > 0 && (
            <ScrollReveal className={styles.galleryGrid} effect="fade" slow>
              {galleryPreview.map((photo, index) => (
                <figure key={photo.src}>
                  <PropertyPhoto
                    photo={photo}
                    className={styles.galleryPhoto}
                    sizes={index === 0 ? "(min-width: 85rem) 33rem, (min-width: 48rem) 41vw, 90vw" : "(min-width: 48rem) 25vw, 43vw"}
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className={styles.reviewsPreview} aria-labelledby="home-reviews-title">
        <div className={`site-container ${styles.reviewsPreviewInner}`}>
          <h2 className="section-title" id="home-reviews-title">Guest <em>Reviews</em></h2>
          <div>
            <p>Guest reviews will appear as they become available.</p>
            <LoadingLink className="text-link" href={sitePages.guestReviews.href}>
              Explore guest reviews <SiteIcon name="arrow" />
            </LoadingLink>
          </div>
        </div>
      </section>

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
