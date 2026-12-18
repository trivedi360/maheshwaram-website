import type { Metadata } from "next";
import Link from "next/link";
import { DirectionsLink } from "@/components/directions-link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { hotel, sitePages } from "@/content/site";
import styles from "../inner-pages.module.css";

export const metadata: Metadata = {
  title: sitePages.contact.label,
  description: `Contact ${hotel.name} in ${hotel.location} by WhatsApp or email for accommodation and property enquiries.`,
};

export default function ContactPage() {
  return (
    <section className={styles.contactOpening} aria-labelledby="contact-title">
      <div className="site-container">
        <div className={styles.contactIntro}>
          <p className="eyebrow">{hotel.name}</p>
          <h1 id="contact-title" className="page-title">Get in <em>touch.</em></h1>
          <p>Contact the hotel about rooms, furnished flats or the meeting space.</p>
        </div>
        <ScrollReveal className={styles.contactChannels} effect="fade" stagger>
          <a className={`${styles.contactCard} ${styles.whatsappCard}`} href={hotel.whatsappUrl}>
            <span className={styles.contactIcon}><SiteIcon name="chat" /></span>
            <h2>WhatsApp</h2>
            <p>{hotel.whatsappNumber}</p>
            <span className={styles.channelAction}>Send a message <SiteIcon name="external" /></span>
          </a>
          <a className={styles.contactCard} href={hotel.emailUrl}>
            <span className={styles.contactIcon}><SiteIcon name="email" /></span>
            <h2>Email</h2>
            <p>{hotel.email}</p>
            <span className={styles.channelAction}>Write to the hotel <SiteIcon name="arrow" /></span>
          </a>
        </ScrollReveal>
        <div className={styles.contactLocation}>
          <p><SiteIcon name="pin" /> {hotel.location}, India</p>
          <div className={styles.contactLocationActions}>
            <Link className="text-link" href={sitePages.location.href}>View the location <SiteIcon name="arrow" /></Link>
            <DirectionsLink className="text-link" />
          </div>
        </div>
      </div>
    </section>
  );
}
