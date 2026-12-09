import type { Metadata } from "next";
import { PreparationPage } from "@/components/preparation-page";
import { sitePages } from "@/content/site";

const { label } = sitePages.stay;

export const metadata: Metadata = { title: label };

export default function StayPage() {
  return <PreparationPage title={label} />;
}
