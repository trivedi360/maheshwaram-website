import type { Metadata } from "next";
import Link from "next/link";
import { SiteIcon } from "@/components/site-icon";
import { approvedFeedbackUrl, approvedGuestReviews } from "@/content/guest-reviews";
import { hotel, sitePages } from "@/content/site";
import styles from "./guest-reviews.module.css";

export const metadata: Metadata = {
  title: sitePages.guestReviews.label,
  description: `Guest reviews and enquiries about ${hotel.name} in ${hotel.location}.`,
};

export default function GuestReviewsPage() {
  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <div className={`dark-panel ${styles.opening}`}>
        <div className="site-container">
          <p className="eyebrow">{hotel.name}</p>
          <h1 className="page-title" id="reviews-title">Guest <em>Reviews</em></h1>
          <p>Read about stays shared by guests of {hotel.name} as their reviews become available.</p>
        </div>
      </div>

      <div className={`site-container ${styles.content}`}>
        {approvedGuestReviews.length > 0 ? (
          <div className={styles.reviewList}>
            {approvedGuestReviews.map(({ quote, attribution }) => (
              <figure key={quote}>
                <blockquote>{quote}</blockquote>
                <figcaption>{attribution}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2 className="section-title">From our guests</h2>
            <p>Guest reviews will appear here once they are approved for publication.</p>
          </div>
        )}

        <div className={styles.actions}>
          {approvedFeedbackUrl && (
            <a className="button-outline" href={approvedFeedbackUrl}>Share feedback <SiteIcon name="external" /></a>
          )}
          <Link className="button-primary" href={sitePages.contact.href}>Contact the hotel <SiteIcon name="arrow" /></Link>
          <Link className="text-link" href={sitePages.stay.href}>Explore accommodation <SiteIcon name="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
