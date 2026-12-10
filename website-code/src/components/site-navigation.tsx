"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { publishedPages } from "@/content/site";
import { WhatsAppLink } from "./whatsapp-link";

function NavigationLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: (isCurrentPage: boolean) => void;
}) {
  return (
    <ul className="navigation-links">
      {publishedPages.map(({ href, label }) => {
        const isCurrentPage = pathname === href;

        return (
          <li key={href}>
            <Link
              className="navigation-link"
              href={href}
              aria-current={isCurrentPage ? "page" : undefined}
              onClick={onNavigate ? () => onNavigate(isCurrentPage) : undefined}
            >
              {label}
            </Link>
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
      className="lg:hidden"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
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
        {open ? "Close menu" : "Menu"}
      </button>
      <nav id={menuId} className="mobile-navigation" aria-label="Main" hidden={!open}>
        <div className="site-container mobile-navigation-inner">
          <NavigationLinks pathname={pathname} onNavigate={closeMenu} />
          <WhatsAppLink />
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
      <WhatsAppLink label="Enquire on WhatsApp" />
      </nav>
      <MobileNavigation key={pathname} pathname={pathname} />
    </>
  );
}
