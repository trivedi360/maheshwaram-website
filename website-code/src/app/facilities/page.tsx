import type { Metadata } from "next";
import { FacilityList } from "@/components/facility-list";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { canShowGalleryPhoto, propertyPhotos, receptionPhoto } from "@/content/property-photos";
import { hotel, sitePages } from "@/content/site";
import styles from "../inner-pages.module.css";

export const metadata: Metadata = {
  title: sitePages.facilities.label,
  description: `Explore the facilities at ${hotel.name}, including a kitchen, parking, reception and a meeting space.`,
};

export default function FacilitiesPage() {
  return (
    <>
      <section className={styles.facilitiesOpening} aria-labelledby="facilities-title">
        <div className={`site-container ${styles.facilityFeature}`}>
          <div className={styles.facilityCopy}>
            <h1 className="page-title" id="facilities-title">Facilities <em>&amp; amenities</em></h1>
            <ScrollReveal effect="fade">
              <FacilityList />
            </ScrollReveal>
          </div>
          <div className={styles.facilityPhotos}>
            <figure className={styles.kitchenFrame}>
              <PropertyPhoto photo={propertyPhotos.kitchen} className={styles.kitchenPhoto} sizes="(min-width: 85rem) 31rem, (min-width: 48rem) 40vw, 92vw" priority />
              <figcaption>Kitchen at the property</figcaption>
            </figure>
            {canShowGalleryPhoto(receptionPhoto) && (
              <figure className={styles.receptionFrame}>
                <PropertyPhoto photo={receptionPhoto} className={styles.receptionPhoto} sizes="(min-width: 85rem) 31rem, (min-width: 48rem) 40vw, 92vw" />
                <figcaption>{receptionPhoto.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>
      <section className={styles.meeting} aria-labelledby="meeting-title">
        <div className={`site-container ${styles.meetingInner}`}>
          <ScrollReveal effect="fade">
            <h2 className="section-title" id="meeting-title">Meeting space</h2>
            <p>Guests can conduct meetings at the property. Contact the hotel for details.</p>
          </ScrollReveal>
          <WhatsAppLink label="Enquire about meetings" />
        </div>
      </section>
    </>
  );
}
