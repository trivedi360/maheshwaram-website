import { propertyPhotos } from "./property-photos";
import { accommodation } from "./site";

const roomPhoto = (file: string, alt: string) => ({
  src: `/assets/images/rooms/Room_${file}.webp`, alt,
});

const signaturePhotos = [
  roomPhoto("_Green_01", "Green wall, bed and sofa"),
  roomPhoto("Gray_08", "Grey wall, bed and green sofa"),
  roomPhoto("_Green_02", "Green panelled wall and sofa beside the bed"),
];

const flatFeatures = [
  "Two TVs, one in the hall and one in a bedroom. One is 55 inches.",
  "Soundbar and sofa bed",
  "Two sofas in the dining room and one in a bedroom",
  "Two bathrooms and a water heater",
  "Kitchen with a stove, kettle and cookware",
  "Fridge and RO-filtered water",
  "AC in the bedrooms and dining area",
];

export const stays = [
  {
    id: "flats", title: "2 BHK Flat",
    description: `Two bedrooms and a living room. Sleeps up to ${accommodation.maxGuestsPerFlat} guests.`,
    features: flatFeatures,
    photos: [propertyPhotos.flat, ...signaturePhotos, propertyPhotos.hero, propertyPhotos.kitchen],
  },
  {
    id: "three-bedroom", title: "3 BHK Flat",
    description: `Three bedrooms and a living room. Sleeps up to ${accommodation.maxGuestsPerFlat} guests.`,
    features: flatFeatures,
    photos: [
      { src: "/assets/images/diningHall/DiningHall_02 (1).webp", alt: "Hall with framed artwork and seating" },
      ...signaturePhotos,
      { src: "/assets/images/diningHall/DiningHall_04.webp", alt: "Hallway with warm lighting" },
      { src: "/assets/images/diningHall/DiningHall_05.webp", alt: "Living area with sofas and a television" },
      roomPhoto("Gray_06", "Bedside light and flowers against grey panelling"),
    ],
  },
  {
    id: "rooms", title: "Deluxe Room",
    description: "One bed with white linen and warm wood finishes. Choose orange or grey wall panels.",
    features: [],
    photos: [
      roomPhoto("Orange_01", "Double bed against orange and gold wall panels"),
      propertyPhotos.room,
      roomPhoto("Orange_03", "Orange wall and bedside lighting"),
      roomPhoto("Gray_02", "Double bed and grey wall panels with gold trim"),
      roomPhoto("Orange_04", "Bedside lamp and table beside the orange headboard"),
    ],
  },
];
