import type { Metadata } from "next";
import { hotel, sitePages } from "@/content/site";
import { StayCollection } from "./stay-collection";

export const metadata: Metadata = {
  title: sitePages.stay.label,
  description: `Compare rooms and furnished flats at ${hotel.name} in ${hotel.location} and enquire about dates on WhatsApp.`,
};

export default function StayPage() {
  return <StayCollection />;
}
