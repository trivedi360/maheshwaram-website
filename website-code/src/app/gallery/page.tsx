import type { Metadata } from "next";
import Link from "next/link";
import { GalleryViewer } from "@/components/gallery-viewer";
import { PropertyPhoto } from "@/components/property-photo";
import { SiteIcon } from "@/components/site-icon";
import { getVisibleGalleryGroups } from "@/content/property-photos";
import { hotel, sitePages } from "@/content/site";
import { GalleryEffects } from "./gallery-effects";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: sitePages.gallery.label,
  description: `Explore the property gallery for ${hotel.name} in ${hotel.location}.`,
};

export default function GalleryPage() {
  const groups = getVisibleGalleryGroups();
  const photos = groups.flatMap((group) => group.photos);

  return (
    <section className={styles.page} aria-labelledby="gallery-title">
      <div className={styles.opening}>
        <div className={`site-container ${styles.intro}`}>
          <div>
            <p className="eyebrow">{hotel.name}</p>
            <h1 id="gallery-title" className="page-title">Gallery</h1>
          </div>
          <div>
            <p>Explore the hotel’s entrance, rooms and interiors through property photographs.</p>
            <Link className="button-primary" href={sitePages.stay.href}>Explore stays <SiteIcon name="arrow" /></Link>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        {photos.length > 0 ? (
          <GalleryEffects>
            <nav aria-label="Photo categories" className={styles.categoryNav}>
              {groups.map(({ title }, index) => (
                <a key={title} href={`#gallery-group-${index}`}>{title}</a>
              ))}
            </nav>
            <GalleryViewer photos={photos}>
              {groups.map(({ title, photos }, index) => (
                <section key={title} className={styles.group} aria-labelledby={`gallery-group-${index}`}>
                  <h2 className="section-title" id={`gallery-group-${index}`}>{title}</h2>
                  <div className={styles.grid}>
                    {photos.map((photo) => (
                      <figure key={photo.src}>
                        <a href={photo.src} data-gallery-photo={photo.src} className={styles.photoLink}>
                          <PropertyPhoto
                            photo={photo}
                            className={styles.photo}
                            sizes="40vw"
                          />
                        </a>
                      </figure>
                    ))}
                  </div>
                </section>
              ))}
            </GalleryViewer>
          </GalleryEffects>
        ) : (
          <div className={`dark-panel ${styles.empty}`}>
            <h2 className="section-title">Property photographs</h2>
            <p>Photographs will appear here once they are approved for publication.</p>
            <Link className="button-outline" href={sitePages.facilities.href}>Explore facilities <SiteIcon name="arrow" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
