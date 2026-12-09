import Link from "next/link";
import { hotel, sitePages } from "@/content/site";
import { SiteNavigation } from "./site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link className="site-wordmark" href={sitePages.home.href}>
          {hotel.name}
        </Link>
        <SiteNavigation />
      </div>
    </header>
  );
}
