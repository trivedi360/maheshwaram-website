import Image from "next/image";
import { hotel, navigationPages, sitePages } from "@/content/site";
import { SiteIcon } from "./site-icon";
import { LoadingLink } from "./loading-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-identity">
          <LoadingLink className="site-wordmark" href={sitePages.home.href}>
            <Image src="/assets/logo/09_gold_crest_monogram.svg" alt={hotel.name} width={112} height={75} unoptimized />
            <span aria-hidden="true">{hotel.name}</span>
          </LoadingLink>
          <a className="footer-location" href={hotel.directionsUrl}><SiteIcon name="pin" />{hotel.location}, India</a>
        </div>

        <nav aria-labelledby="footer-navigation-title">
          <h2 id="footer-navigation-title" className="footer-label">Explore</h2>
          <ul className="footer-navigation">
            {navigationPages.map(({ href, label }) => (
              <li key={href}>
                <LoadingLink href={href}>{label}</LoadingLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-label">Enquiries</h2>
          <address className="footer-contacts">
            <a href={hotel.whatsappUrl} className="footer-chat"><SiteIcon name="chat" />WhatsApp {hotel.whatsappNumber}</a>
            <a href={hotel.emailUrl}><SiteIcon name="email" />{hotel.email}</a>
            <a href={hotel.instagramUrl}><SiteIcon name="instagram" />Instagram</a>
          </address>
        </div>
      </div>
      <div className="site-container footer-base">
        <small>© {hotel.name}</small>
        <a href="#main-content">Back to top <SiteIcon name="arrow" /></a>
      </div>
    </footer>
  );
}
