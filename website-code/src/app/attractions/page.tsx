import type { Metadata } from "next";
import Image from "next/image";
import { AttractionCredit } from "@/components/attraction-credit";
import { LoadingLink } from "@/components/loading-link";
import { SiteIcon } from "@/components/site-icon";
import { attractions } from "@/content/attractions";
import { sitePages } from "@/content/site";
import styles from "./attractions.module.css";

export const metadata: Metadata = {
  title: "Attractions in Sitamarhi and beyond",
  description: "Explore Punaura Dham in Sitamarhi, Janaki Mandir in Nepal, Darbhanga and Golghar in Patna.",
};

export default function AttractionsPage() {
  return (
    <>
      <section className={styles.intro} aria-labelledby="places-title">
        <div className="site-container">
          <LoadingLink href={sitePages.home.href + "#about-title"}>← Back to the hotel</LoadingLink>
          <h1 className="page-title" id="places-title">Sitamarhi <em>and beyond.</em></h1>
          <p>Start in Punaura village, then explore more of Bihar or plan a trip across the border to Janakpur.</p>
        </div>
      </section>
      <section className={styles.places} aria-label="Places to visit">
        <div className="site-container">
          {attractions.map((place, index) => (
            <article key={place.image}>
              <figure>
                <div className={styles.photo}>
                  <Image src={`/assets/places/${place.image}.webp`} alt={place.alt} fill
                    sizes="(max-width: 760px) 90vw, 46vw" loading={index === 0 ? "eager" : "lazy"} />
                </div>
                <AttractionCredit place={place} />
              </figure>
              <div>
                <p className="eyebrow">{place.location}</p>
                <h2 className="section-title">{place.name}</h2>
                <p>{place.description}</p>
                <p>{place.detail}</p>
                <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ", " + place.location)}`}>
                  Open in Google Maps <SiteIcon name="external" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
