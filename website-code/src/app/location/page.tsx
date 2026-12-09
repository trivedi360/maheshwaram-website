import type { Metadata } from "next";
import { PreparationPage } from "@/components/preparation-page";
import { sitePages } from "@/content/site";

const { label } = sitePages.location;

export const metadata: Metadata = { title: label };

export default function LocationPage() {
  return <PreparationPage title={label} />;
}
