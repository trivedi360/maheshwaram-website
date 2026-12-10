import Link from "next/link";
import { hotel, publishedPages, sitePages } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-identity">
          <Link className="site-wordmark" href={sitePages.home.href}>
            {hotel.name}
          </Link>
          <a className="footer-location" href={hotel.directionsUrl}>{hotel.location}, India</a>
        </div>

        <nav aria-labelledby="footer-navigation-title">
          <h2 id="footer-navigation-title" className="footer-label">Explore</h2>
          <ul className="footer-navigation">
            {publishedPages.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-label">Enquiries</h2>
          <address className="footer-contacts">
            <a href={hotel.whatsappUrl}>WhatsApp {hotel.whatsappNumber}</a>
            <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
          </address>
        </div>
      </div>
    </footer>
  );
}
