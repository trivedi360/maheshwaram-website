import { PreparationPage } from "@/components/preparation-page";
import { hotel, siteCopy } from "@/content/site";

export default function Home() {
  return (
    <PreparationPage title={hotel.name} message={siteCopy.homePreparation} />
  );
}
