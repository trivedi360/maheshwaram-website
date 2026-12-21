import type { Metadata } from "next";
import { LoadingLink } from "@/components/loading-link";
import Explorer from "./explorer";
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
        <div className={`site-container ${styles.bannerContent}`}>
          <LoadingLink className="button-primary" href={sitePages.home.href + "#about-title"}>← Back to the hotel</LoadingLink>
          <h1 className="page-title" id="places-title">A welcome in <em>Sitamarhi.</em></h1>
          <p>Explore the temples of Sitamarhi, follow the Mithila art trail or plan a journey into Nepal.</p>
        </div>
      </section>
      <Explorer />
    </>
  );
}
