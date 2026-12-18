import type { Metadata } from "next";
import Link from "next/link";
import { DirectionsLink } from "@/components/directions-link";
import { PropertyPhoto } from "@/components/property-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { canShowGalleryPhoto, entrancePhoto } from "@/content/property-photos";
import { hotel, sitePages } from "@/content/site";
import styles from "../inner-pages.module.css";

export const metadata: Metadata = {
  title: sitePages.location.label,
  description: `Find ${hotel.name} in ${hotel.location}, India, and get directions to the hotel on Google Maps.`,
};

export default function LocationPage() {
  return (
    <section className={styles.locationOpening} aria-labelledby="location-title">
      <div className={`site-container ${styles.locationLayout}`}>
        <div className={styles.locationDetails}>
          <div className={styles.locationIntro}>
            <p className="eyebrow"><SiteIcon name="pin" /> {hotel.location}, India</p>
            <h1 id="location-title" className="page-title">Find <em>the hotel.</em></h1>
            <p>Get directions to {hotel.name} using the hotel’s Google Maps pin.</p>
          </div>
          <DirectionsLink className="button-primary" label="Get directions" />
          <Link className="text-link" href={sitePages.contact.href}>
            Contact the hotel <SiteIcon name="arrow" />
          </Link>
          {canShowGalleryPhoto(entrancePhoto) && (
            <figure className={styles.entranceFrame}>
              <PropertyPhoto photo={entrancePhoto} className={styles.entrancePhoto} sizes="(min-width: 48rem) 30vw, 90vw" />
              <figcaption>{entrancePhoto.caption}</figcaption>
            </figure>
          )}
        </div>
        <div className={styles.mapFrame}>
          <ScrollReveal className={styles.mapFrameOutline} effect="fade">
            <span aria-hidden="true" />
          </ScrollReveal>
          <iframe
            title={`Google Maps location of ${hotel.name}`}
            src={hotel.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
