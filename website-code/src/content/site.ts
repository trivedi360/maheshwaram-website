const whatsappNumber = "7779957588";

export const hotel = {
  name: "Hotel Maheshwaram Palace",
  location: "Sitamarhi, Bihar",
  email: "maheshwaram2026@gmail.com",
  whatsappNumber,
  whatsappUrl: `https://wa.me/91${whatsappNumber}`,
} as const;

export const sitePages = {
  home: { label: "Home", href: "/", published: true },
  stay: { label: "Stay", href: "/stay", published: true },
  facilities: { label: "Facilities", href: "/facilities", published: true },
  gallery: { label: "Gallery", href: "/gallery", published: false },
  guestReviews: { label: "Guest Reviews", href: "/guest-reviews", published: false },
  location: { label: "Location", href: "/location", published: true },
  contact: { label: "Contact", href: "/contact", published: true },
} as const;

export const publishedPages = Object.values(sitePages).filter(
  (page) => page.published,
);

export const siteCopy = {
  homePreparation: "Our website is being prepared.",
  pagePreparation: "This page is being prepared.",
  whatsappAction: "Enquire on WhatsApp",
} as const;
