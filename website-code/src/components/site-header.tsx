import Image from "next/image";
import { hotel, sitePages } from "@/content/site";
import { LoadingLink } from "./loading-link";
import { SiteNavigation } from "./site-navigation";
import { StickyHeader } from "./sticky-header";

export function SiteHeader() {
  return (
    <StickyHeader>
      <div className="site-container header-inner">
        <LoadingLink className="site-logo" href={sitePages.home.href}>
          <Image
            src="/assets/logo/mp-hotel-horizontal.png"
            alt={hotel.name}
            width={477}
            height={144}
            loading="eager"
            unoptimized
          />
          <span aria-hidden="true">Maheshwaram Palace</span>
        </LoadingLink>
        <SiteNavigation />
      </div>
    </StickyHeader>
  );
}
