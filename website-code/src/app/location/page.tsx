import type { Metadata } from "next";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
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
          <p className="eyebrow"><SiteIcon name="pin" /> {hotel.location}, India</p>
          <h1 id="location-title" className="page-title">Find <em>the hotel.</em></h1>
          <p>Get directions to {hotel.name} using the hotel’s Google Maps pin.</p>
          <a className="button-primary" href={hotel.directionsUrl}>
            Get directions <SiteIcon name="external" />
          </a>
          <Link className="text-link" href={sitePages.contact.href}>
            Contact the hotel <SiteIcon name="arrow" />
          </Link>
        </div>
        <div className={styles.mapFrame}>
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
