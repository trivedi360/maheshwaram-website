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
  src: "/assets/images/outdoorExterior/Outdoor_Exterior_2.webp",
  alt: "Hotel entrance with illuminated stone steps and potted plants",
  caption: "Hotel entrance",
};

export const receptionPhoto: GalleryPhoto = {
  src: "/assets/images/reception/Reception_3.webp",
  alt: "Reception counter beneath the hotel sign and a lit ceiling",
  caption: "Reception desk",
};

const galleryGroups: readonly { title: string; photos: readonly GalleryPhoto[] }[] = [
  {
    title: "Exterior",
    photos: [
      entrancePhoto,
      {
        src: "/assets/images/outdoorExterior/Outdoor_Exterior_5.webp",
        alt: "Hotel façade with blue balcony trim, stone steps and potted plants",
        caption: "Front of the hotel",
      },
    ],
  },
  {
    title: "Guest rooms",
    photos: [
      {
        src: "/assets/images/rooms/Room_Gray_07.webp",
        alt: "Bed with white linens and folded towels against a grey panelled wall",
        caption: "Guest room",
      },
      {
        src: "/assets/images/rooms/Room_Orange_03.webp",
        alt: "White bedding and rust-coloured pillows in front of a gold-trimmed wall",
        caption: "Warm-toned room",
      },
      {
        src: "/assets/images/rooms/Room__Green_01.webp",
        alt: "Guest room with a green accent wall, matching sofa and white bedding",
        caption: "Green room details",
      },
      {
        src: "/assets/images/rooms/Room_Gray_06.webp",
        alt: "Round side table and reading light beside the bed",
        caption: "Bedside details",
      },
    ],
  },
  {
    title: "Reception",
    photos: [
      receptionPhoto,
      {
        src: "/assets/images/reception/Reception_4.webp",
        alt: "Reception seating with a brown sofa, small round tables and colourful wall art",
        caption: "Reception seating",
      },
    ],
  },
  {
    title: "Sitting areas",
    photos: [
      {
        src: "/assets/images/diningHall/DiningHall_05.webp",
        alt: "Sitting area with caramel-coloured sofas and a television set into a wooden wall",
        caption: "Sitting area",
      },
      {
        src: "/assets/images/diningHall/DiningHall_02 (1).webp",
        alt: "Hallway opening onto a sofa seating area, with framed wall art",
        caption: "Hallway and seating",
      },
    ],
  },
  {
    title: "Kitchen",
    photos: [
      {
        src: "/assets/images/kitchen/Kitchen_02.webp",
        alt: "Corner kitchen counter with black upper cabinets and pale drawers",
        caption: "Kitchen counter",
      },
      {
        src: "/assets/images/kitchen/Kitchen_01.webp",
        alt: "Wide tiled floor in front of an L-shaped kitchen counter",
        caption: "Kitchen interior",
      },
    ],
  },
  {
    title: "Bathrooms",
    photos: [
      {
        src: "/assets/images/bathroom/Bathroom_White_02.webp",
        alt: "Bathroom with white marble-patterned tiles, a basin and wall-mounted shower",
        caption: "White-tiled bathroom",
      },
      {
        src: "/assets/images/bathroom/Bathroom_Warm_01.webp",
        alt: "Bathroom with warm beige tiles and a wall-mounted basin",
        caption: "Warm-tiled bathroom",
      },
    ],
  },
];

export function canShowGalleryPhoto(photo: GalleryPhoto) {
  return process.env.NODE_ENV === "development" || photo.approvedForPublication === true;
}

export function getVisibleGalleryGroups() {
  return galleryGroups
    .map(({ title, photos }) => ({ title, photos: photos.filter(canShowGalleryPhoto) }))
    .filter(({ photos }) => photos.length > 0);
}
