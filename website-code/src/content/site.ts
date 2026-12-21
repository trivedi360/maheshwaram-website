const whatsappNumber = "7779957588";
const instagram = "hotelmaheshwaram_stm2026";
const email = "maheshwaram2026@gmail.com";

export const hotel = {
  name: "Hotel Maheshwaram Palace",
  location: "Sitamarhi, Bihar",
  email,
  emailUrl: `mailto:${email}`,
  instagramHandle: `@${instagram}`,
  instagramUrl: `https://www.instagram.com/${instagram}/`,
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

export const stayTimes = {
  checkIn: { label: "12:00 PM", time: "12:00" },
  checkOut: { label: "11:00 AM", time: "11:00" },
} as const;

export const sitePages = {
  home: { label: "Home", href: "/" },
  stay: { label: "Stay", href: "/stay" },
  facilities: { label: "Facilities", href: "/facilities" },
  gallery: { label: "Gallery", href: "/gallery" },
  attractions: { label: "Attractions", href: "/attractions" },
  location: { label: "Location & Contact", href: "/location" },
} as const;

export const navigationPages = Object.values(sitePages);
