import Image from "next/image";
import Link from "next/link";
import { hotel, sitePages } from "@/content/site";
import { SiteNavigation } from "./site-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link className="site-logo" href={sitePages.home.href}>
          <Image
            src="/assets/logo/mp-hotel-horizontal.png"
            alt={hotel.name}
            width={477}
            height={144}
            loading="eager"
            unoptimized
          />
        </Link>
        <SiteNavigation />
      </div>
    </header>
  );
}
