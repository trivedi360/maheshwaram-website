const whatsappNumber = "7779957588";

export const hotel = {
  name: "Hotel Maheshwaram Palace",
  location: "Sitamarhi, Bihar",
  email: "maheshwaram2026@gmail.com",
  whatsappNumber,
  whatsappUrl: `https://wa.me/91${whatsappNumber}`,
  directionsUrl: "https://maps.app.goo.gl/LKcBwA5hMfRDqbTT9",
  // The marker matches the coordinates in the owner-approved directions link.
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m3!2m1!1s26.5929202,85.482723!6i16",
} as const;

export const accommodation = {
  rooms: 4,
  flats: 5,
  flatLayout: "2 BHK",
  maxGuestsPerFlat: 8,
} as const;

export const facilities = [
  "Parking",
  "Reception/help desk",
  "Lift",
  "Power backup",
  "Kitchen",
  "Sofa",
  "Refrigerator",
  "Food service",
  "Meeting space",
] as const;

export const stayTimes = {
  checkIn: { label: "12:00 PM", time: "12:00" },
  checkOut: { label: "11:00 AM", time: "11:00" },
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
