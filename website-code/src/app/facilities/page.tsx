import type { Metadata } from "next";
import { PreparationPage } from "@/components/preparation-page";
import { sitePages } from "@/content/site";

const { label } = sitePages.facilities;

export const metadata: Metadata = { title: label };

export default function FacilitiesPage() {
  return <PreparationPage title={label} />;
}
