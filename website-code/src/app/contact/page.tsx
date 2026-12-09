import type { Metadata } from "next";
import { PreparationPage } from "@/components/preparation-page";
import { sitePages } from "@/content/site";

const { label } = sitePages.contact;

export const metadata: Metadata = { title: label };

export default function ContactPage() {
  return <PreparationPage title={label} />;
}
