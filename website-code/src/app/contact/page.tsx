import { ContactLinks } from "@/components/contact-links";
import type { Metadata } from "next";
import Link from "next/link";
import { DirectionsLink } from "@/components/directions-link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteIcon } from "@/components/site-icon";
import { hotel, sitePages } from "@/content/site";
import styles from "../inner-pages.module.css";

export const metadata: Metadata = {
  title: sitePages.contact.label,
  description: `Contact ${hotel.name} in ${hotel.location} by phone, WhatsApp, Instagram or email for accommodation and property enquiries.`,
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
        <ScrollReveal className={styles.contactChannels} effect="fade">
          <ContactLinks />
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
