"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { hotel, sitePages } from "@/content/site";
import { LoadingLink } from "./loading-link";


function HeaderContact({ compact = false }: { compact?: boolean }) {
  return (
    <a href={hotel.whatsappUrl} className="header-contact">
      <span>{compact ? "WhatsApp" : "Enquire on WhatsApp"}</span>
      <strong>+91 {hotel.whatsappNumber.slice(0, 5)} {hotel.whatsappNumber.slice(5)}</strong>
    </a>
  );
}

const headerPages = [
  sitePages.home,
  sitePages.stay,
  sitePages.facilities,
  sitePages.gallery,
  sitePages.location,
];

function NavigationLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: (isCurrentPage: boolean) => void;
}) {
  return (
    <ul className="navigation-links">
      {headerPages.map(({ href, label }) => {
        const isCurrentPage = pathname === href;

        return (
          <li key={href}>
            <LoadingLink
              className="navigation-link"
              href={href}
              aria-current={isCurrentPage ? "page" : undefined}
              onClick={onNavigate ? () => onNavigate(isCurrentPage) : undefined}
            >
              {label}
            </LoadingLink>
          </li>
        );
      })}
    </ul>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const disclosureRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const disclosure = disclosureRef.current;
    if (!open || !disclosure) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !disclosure.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown, true);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown, true);
    };
  }, [open]);

  function closeMenu(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) {
      toggleRef.current?.focus();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (open && event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (open && !event.currentTarget.contains(event.relatedTarget)) {
      closeMenu(false);
    }
  }

  return (
    <div
      ref={disclosureRef}
      className="mobile-header-controls"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <HeaderContact compact />
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(event) => {
          if (!open) {
            event.currentTarget.focus();
          }
          setOpen(!open);
        }}
      >
        <span className="menu-icon" aria-hidden="true" />
        Menu
      </button>
      <nav id={menuId} className="mobile-navigation" aria-label="Main" hidden={!open}>
        <div className="site-container mobile-navigation-inner">
          <NavigationLinks pathname={pathname} onNavigate={closeMenu} />
        </div>
      </nav>
    </div>
  );
}

export function SiteNavigation() {
  const pathname = usePathname();

  return (
    <>
      <nav className="desktop-navigation" aria-label="Main">
        <NavigationLinks pathname={pathname} />
        <HeaderContact />
      </nav>
      <MobileNavigation key={pathname} pathname={pathname} />
    </>
  );
}
