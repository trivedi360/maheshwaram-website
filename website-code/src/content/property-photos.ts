export const propertyPhotos = {
  hero: {
    src: "/assets/images/diningHall/DiningHall_03.webp",
    alt: "Hotel sitting area with brown and beige sofas, a television and recessed lighting",
  },
  room: {
    src: "/assets/images/rooms/Room_Gray_01_1.webp",
    alt: "Guest room with white bedding and a dark panelled wall with gold trim",
  },
  flat: {
    src: "/assets/images/diningHall/DiningHall_01.webp",
    alt: "Sitting area with brown and beige sofas and a rectangular coffee table",
  },
  kitchen: {
    src: "/assets/images/kitchen/06_Modern_Kitchen.webp",
    alt: "Kitchen counter with a stovetop, pale cabinetry and under-cabinet lighting",
  },
} as const;

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  approvedForPublication?: true;
};

export const homepagePhotos: {
  reception: GalleryPhoto;
  roomDetails: readonly GalleryPhoto[];
  flatDetail: GalleryPhoto;
} = {
  reception: {
    src: "/assets/images/reception/Reception_1.webp",
    alt: "Hotel reception with a stone counter, brass sign and seating",
    caption: "Hotel reception",
  },
  roomDetails: [
    {
      src: "/assets/images/rooms/Room__Green_02.webp",
      alt: "Guest room with white bed linens and a green panelled wall",
      caption: "Guest room",
    },
    {
      src: "/assets/images/rooms/Room_Orange_04.webp",
      alt: "Bedside reading light and a small vase next to rust-coloured pillows",
      caption: "Bedside details",
    },
  ],
  flatDetail: {
    src: "/assets/images/diningHall/DiningHall_04.webp",
    alt: "Hotel hallway with framed artwork and warm ceiling lighting",
    caption: "Hallway at the hotel",
  },
};

export const entrancePhoto: GalleryPhoto = {
  approvedForPublication: true,
  src: "/assets/images/outdoorExterior/Outdoor_Exterior_2.webp",
  alt: "Hotel entrance with illuminated stone steps and potted plants",
  caption: "Hotel entrance",
};

export const receptionPhoto: GalleryPhoto = {
  src: "/assets/images/reception/Reception_3.webp",
  alt: "Reception counter beneath the hotel sign and a lit ceiling",
  caption: "Reception desk",
};

function galleryGroup(title: string, entries: [string, string][]) {
  return {
    title,
    photos: entries.map(([path, alt]): GalleryPhoto => ({
      src: `/${path}`, alt, caption: title, approvedForPublication: true,
    })),
  };
}

const galleryGroups = [
  galleryGroup("Exterior", [
    ["assets/images/outdoorExterior/07_Building_Exterior.webp", "Hotel façade and balconies"],
    ["assets/images/outdoorExterior/Outdoor_Exterior_1.webp", "Balcony railings above the shuttered entrance"],
    ["assets/images/outdoorExterior/Outdoor_Exterior_2.webp", "Illuminated entrance with stone steps"],
    ["assets/images/outdoorExterior/Outdoor_Exterior_3.webp", "Side entrance and balcony"],
    ["assets/images/outdoorExterior/Outdoor_Exterior_4.webp", "Front elevation with balcony lights"],
    ["assets/images/outdoorExterior/Outdoor_Exterior_5.webp", "Hotel façade with blue trim and plants"],
    ["assets/images/outdoorExterior/Outdoor_Road.webp", "Road leading to the hotel"],
  ]),
  galleryGroup("Guest rooms", [
    ["assets/images/rooms/Room_Gray_01.webp", "Bed against grey wall panels"],
    ["assets/images/rooms/Room_Gray_01_1.webp", "Guest room with dark panelling and white bedding"],
    ["assets/images/rooms/Room_Gray_02.webp", "Grey headboard with gold trim"],
    ["assets/images/rooms/Room_Gray_02_1.webp", "Bed beside a wooden wardrobe"],
    ["assets/images/rooms/Room_Gray_03.webp", "Bed facing the dressing mirror"],
    ["assets/images/rooms/Room_Gray_04.webp", "Guest room with a wooden desk"],
    ["assets/images/rooms/Room_Gray_05.webp", "Green armchair beside the mirror"],
    ["assets/images/rooms/Room_Gray_06.webp", "Flowers and light on the bedside table"],
    ["assets/images/rooms/Room_Gray_07.webp", "White linens against a grey wall"],
    ["assets/images/rooms/Room_Gray_08.webp", "Grey bedroom with a green sofa"],
    ["assets/images/rooms/Room_Orange_01.webp", "Bed against orange wall panels"],
    ["assets/images/rooms/Room_Orange_02.webp", "Orange room with a wooden door"],
    ["assets/images/rooms/Room_Orange_03.webp", "White bedding and rust-coloured pillows"],
    ["assets/images/rooms/Room_Orange_04.webp", "Bedside lamp beside the orange headboard"],
    ["assets/images/rooms/Room_Orange_05.webp", "Wardrobe and dressing mirror"],
    ["assets/images/rooms/Room__Green_01.webp", "Green room with matching sofa"],
    ["assets/images/rooms/Room__Green_02.webp", "White bed linen and green wall panels"],
    ["assets/images/rooms/Room__Green_03.webp", "Bedroom viewed from beside the wardrobe"],
    ["assets/images/rooms/Room__Green_04.webp", "Bed with a green runner"],
  ]),
  galleryGroup("Reception", [
    ["assets/images/reception/Reception_1.webp", "Stone reception desk and waiting area"],
    ["assets/images/reception/Reception_2.webp", "Seating beside the front desk"],
    ["assets/images/reception/Reception_3.webp", "Reception desk beneath the hotel sign"],
    ["assets/images/reception/Reception_4.webp", "Reception lounge with a brown sofa"],
    ["assets/images/reception/Reception_5.webp", "Round tables beside the sofa"],
    ["assets/images/reception/Reception_6.webp", "Wall art above the reception seating"],
  ]),
  galleryGroup("Sitting areas", [
    ["assets/images/diningHall/DiningHall_01.webp", "Sofas and a coffee table"],
    ["assets/images/diningHall/DiningHall_02 (1).webp", "Hall with framed artwork"],
    ["assets/images/diningHall/DiningHall_03.webp", "Sitting area with a television"],
    ["assets/images/diningHall/DiningHall_04.webp", "Hallway with warm lighting"],
    ["assets/images/diningHall/DiningHall_05.webp", "Sofas facing a television"],
  ]),
  galleryGroup("Kitchen", [
    ["assets/images/kitchen/06_Modern_Kitchen.webp", "Stovetop and illuminated counter"],
    ["assets/images/kitchen/Kitchen_01.webp", "L-shaped kitchen and tiled floor"],
    ["assets/images/kitchen/Kitchen_02.webp", "Kitchen with black upper cabinets"],
  ]),
  galleryGroup("Bathrooms", [
    ["assets/images/bathroom/Bathroom_01.webp", "Toilet and tiled wall"],
    ["assets/images/bathroom/Bathroom_Warm_01.webp", "Bathroom with a wall-mounted basin"],
    ["assets/images/bathroom/Bathroom_White_01.webp", "White marble-patterned tiles and shower"],
    ["assets/images/bathroom/Bathroom_White_02.webp", "White-tiled bathroom with a basin"],
    ["assets/images/bathroom/Bathroom_warm_02.webp", "Warm-toned shower area"],
  ]),
];

export function canShowGalleryPhoto(photo: GalleryPhoto) {
  return process.env.NODE_ENV === "development" || photo.approvedForPublication === true;
}

export function getVisibleGalleryGroups() {
  return galleryGroups
    .map(({ title, photos }) => ({ title, photos: photos.filter(canShowGalleryPhoto) }))
    .filter(({ photos }) => photos.length > 0);
}
