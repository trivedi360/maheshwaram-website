import { facilities } from "@/content/site";
import { SiteIcon } from "./site-icon";

const facilityIcons = {
  Parking: "car",
  "Reception/help desk": "reception",
  Lift: "lift",
  "Power backup": "power",
  Kitchen: "kitchen",
  Sofa: "sofa",
  Refrigerator: "fridge",
  "Food service": "food",
  "Meeting space": "meeting",
} as const;

export function FacilityList() {
  return (
    <ul className="facility-list" role="list">
      {facilities.map((facility) => (
        <li key={facility}>
          <SiteIcon name={facilityIcons[facility]} />
          <span>{facility}</span>
        </li>
      ))}
    </ul>
  );
}
