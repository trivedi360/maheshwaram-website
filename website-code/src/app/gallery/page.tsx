import type { Metadata } from "next";
import Link from "next/link";
import { GalleryViewer } from "@/components/gallery-viewer";
import { PropertyPhoto } from "@/components/property-photo";
import { SiteIcon } from "@/components/site-icon";
import { getVisibleGalleryGroups } from "@/content/property-photos";
import { hotel, sitePages } from "@/content/site";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: sitePages.gallery.label,
  description: `Explore the property gallery for ${hotel.name} in ${hotel.location}.`,
};

export default function GalleryPage() {
  const groups = getVisibleGalleryGroups();
  const photos = groups.flatMap((group) => group.photos);

  return (
    <section aria-labelledby="gallery-title">
      <div className={styles.opening}>
        <div className={`site-container ${styles.intro}`}>
          <div>
            <p className="eyebrow">{hotel.name}</p>
            <h1 id="gallery-title" className="page-title">Gallery</h1>
          </div>
          <div>
            <p>Explore the hotel’s entrance, rooms and interiors through property photographs.</p>
            <Link className="text-link" href={sitePages.stay.href}>Explore the accommodation <SiteIcon name="arrow" /></Link>
          </div>
        </div>
      </div>

      <div className={`site-container ${styles.content}`}>
        {photos.length > 0 ? (
          <>
            {photos.some((photo) => !photo.approvedForPublication) && (
              <p className={styles.preview}>Development preview. Photo publication approval is pending.</p>
            )}
            <nav aria-label="Photo categories" className={styles.categoryNav}>
              {groups.map(({ title }, index) => (
                <a className="text-link" key={title} href={`#gallery-group-${index}`}>{title}</a>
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
                            sizes="(min-width: 85rem) 46rem, (min-width: 45rem) 56vw, 90vw"
                          />
                          <span className={styles.photoAction}>{photo.caption} <SiteIcon name="external" /></span>
                        </a>
                      </figure>
                    ))}
                  </div>
                </section>
              ))}
            </GalleryViewer>
          </>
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
