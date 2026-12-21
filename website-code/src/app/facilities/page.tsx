import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PropertyPhoto } from "@/components/property-photo";
import { SiteIcon } from "@/components/site-icon";
import { chapters, place, travel } from "@/content/facilities";
import { homepagePhotos } from "@/content/property-photos";
import { hotel, sitePages } from "@/content/site";
import { FacilityNav } from "./facility-nav";
import { Timeline } from "./timeline";
import styles from "./facilities.module.css";

export const metadata: Metadata = {
  title: sitePages.facilities.label,
  description: `Explore reception, parking, food service and meeting space at ${hotel.name}. Ask about station transfers and sightseeing in Sitamarhi.`,
};

function enquiry(message: string) {
  return `${hotel.whatsappUrl}?text=${encodeURIComponent(`Hello ${hotel.name}, ${message}`)}`;
}

export default function FacilitiesPage() {
  return (
    <div className={styles.guide}>
      <header className={styles.intro}>
        <div className="site-container">
          <p className="eyebrow">{hotel.location}</p>
          <h1>Facilities <em>&amp; amenities</em></h1>
          <FacilityNav links={[
            ...chapters.map(({ id, label }) => ({ id, label })),
            { id: "travel", label: "Travel assistance" },
          ]} />
        </div>
      </header>
      <Timeline>
        <div className={styles.stage}>
          {chapters.map((item, index) => (
            <figure key={item.id} style={{order: index * 2}}>
              <PropertyPhoto photo={item.photo} className={styles.image} priority={index===0}
                sizes="(max-width: 760px) 92vw, (min-width: 1440px) 38rem, 45vw" />
              {item.id === "comfort" && (
                <div className={styles.qr}>
                  <Image src="/assets/qr-code.svg" width={128} height={128} alt="Illustrative QR code" unoptimized />
                  <span>Sample</span>
                </div>
              )}
            </figure>
          ))}
          <figure style={{order: chapters.length * 2}}>
            <PropertyPhoto photo={{ src: `/assets/places/${place.image}.webp`, alt: place.alt }} className={styles.image} sizes="(max-width: 760px) 92vw, 45vw"/>
            <figcaption className={styles.credit}>
              <a href={`https://commons.wikimedia.org/wiki/File:${place.file}`}>{place.author}</a>
              {" · "}<a href={`https://creativecommons.org/${place.licensePath}/`}>{place.license}</a> · Resized
            </figcaption>
          </figure>
          <figure className={styles.reception} style={{order: chapters.length * 2 + 2}}>
            <PropertyPhoto photo={homepagePhotos.reception} className={styles.image} sizes="100vw" />
          </figure>
        </div>
        {chapters.map((item, index) => (
          <section key={item.id} id={item.id} className={styles.chapter} style={{order: index * 2 + 1}} aria-labelledby={item.id + "-title"}>
            <div>
              <h2 id={item.id + "-title"}>{item.title}</h2>
              <dl>
                {item.entries.map(([icon, title, description, summary]) => (
                  <div key={title}>
                    <dt>
                      {icon === "qr" ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                          <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 13v4h4v4m3 0v-7m-7 5v2"/>
                        </svg>
                      ) : <SiteIcon name={icon} />}
                      {title}
                    </dt>
                    <dd><span>{description}</span><span>{summary}</span></dd>
                  </div>
                ))}
              </dl>
              {"enquiry" in item && <a className="button-primary" href={enquiry(item.enquiry)}>{item.action} <SiteIcon name="arrow" /></a>}
            </div>
          </section>
        ))}
        <section id="travel" style={{order: chapters.length * 2 + 1}} aria-labelledby="travel-title" className={`${styles.chapter} ${styles.travel}`}>
          <div>
            <p className="eyebrow">Beyond the hotel</p>
            <h2 id="travel-title">Travel assistance</h2>
            <p>Ask on WhatsApp about availability and fares before you travel.</p>
            {travel.map(([title, description, message]) => (
              <div key={title} className={styles.request}>
                <h3><a href={enquiry(message)}>{title}<SiteIcon name="external" /></a></h3>
                <p className={styles.travelDetail}>{description}</p>
              </div>
            ))}
            <Link className="button-primary" href={sitePages.attractions.href}>Explore attractions <SiteIcon name="arrow" /></Link>
          </div>
        </section>
        <section className={styles.finale} style={{order: chapters.length * 2 + 3}}>
          <div className="site-container">
            <h2>At your service</h2>
            <a className="button-primary" href={enquiry("Could you help me with my stay?")}>Contact reception <SiteIcon name="chat" /></a>
          </div>
        </section>
      </Timeline>
    </div>
  );
}
