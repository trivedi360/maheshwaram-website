import { attractions } from "./attractions";
import { homepagePhotos, propertyPhotos } from "./property-photos";

export const place = attractions.find(item => item.image === "Janaki_Mandir") ?? attractions[0];
export const chapters = [
  {
    id: "arrival", label: "Arrival", title: "At reception",
    summary: "Reception, parking and lift access.",
    photo: homepagePhotos.reception,
    entries: [
      ["reception", "Reception & help desk", "Start here for check-in, directions to your room and questions during your stay. If you’re travelling with a group, share your arrival plans with the front desk.", "Check in and get directions."],
      ["car", "Parking", "Parking is available at the hotel. If you’re bringing more than one vehicle, tell reception how many spaces you need before you arrive.", "Ask ahead for multiple vehicles."],
      ["lift", "Lift access", "Use the lift to reach the upper floors with your luggage. If you need step-free access, check the route to your room with reception before travelling.", "Reach upper floors by lift."],
    ],
  },
  {
    id: "comfort", label: "Room guide", title: "Inside your room",
    summary: "QR guide, sofa seating and power backup.",
    photo: propertyPhotos.room,
    entries: [
      ["qr", "Your room’s QR guide", "Scan the QR code in your room to read hotel details and guest instructions, call reception, explore nearby attractions or leave a review. The image here is an example.", "Scan for hotel details, reception and reviews."],
      ["sofa", "Sofa seating", "A sofa gives you a place to read or sit together away from the bed. If you’d like one in your accommodation, mention it when you enquire.", "Request a sofa when enquiring."],
      ["power", "Power backup", "The hotel has backup power for interruptions to the local supply. If you rely on a particular appliance, ask which outlets and equipment the backup covers.", "Check which outlets are covered."],
    ],
  },
  {
    id: "meals", label: "Meals", title: "At the table",
    summary: "Kitchen, refrigerator and food service.",
    photo: propertyPhotos.kitchen,
    entries: [
      ["kitchen", "Kitchen", "Planning to cook during your stay? Check kitchen access for your chosen accommodation and ask what cookware is provided before packing.", "Ask about access and cookware."],
      ["fridge", "Refrigerator", "Refrigeration is available at the property. If you’re bringing groceries or drinks, ask reception where you can store them during your stay.", "Check where to store groceries."],
      ["food", "Food service", "For a meal at the hotel, contact reception with your preferred time and the number of people dining. Check the day’s options and prices before ordering.", "Ask for today’s menu and prices."],
    ],
  },
  // Keep illustrative listings in local review until the facilities and photos are approved.
  ...(process.env.NODE_ENV === "development" ? [
    {
      id: "restaurant", label: "Restaurant", title: "Restaurant",
      summary: "Ask about the menu and dining hours.",
      photo: { src: "/assets/images/illustrations/dish.jpg", alt: "Illustrative photograph of a prepared dish" },

      entries: [
        ["food", "Dining enquiries", "Planning a meal with family or friends? Tell reception your preferred time and group size. Ask about the menu, prices and any dietary requirements before you order.", "Share your group size and preferred time."],
      ],
      enquiry: "Could you share the restaurant menu, dining hours and prices for my visit?",
      action: "Ask about dining",
    },
    {
      id: "banquet", label: "Banquet Hall", title: "Banquet Hall",
      summary: "Plan a celebration with your guests.",
      photo: { src: "/assets/images/banquet/banquet.webp", alt: "Illustration of a banquet hall set for a celebration" },

      entries: [
        ["meeting", "Plan a gathering", "Share your occasion, preferred date and estimated guest count. Ask the hotel about seating, dining arrangements and charges before finalising your plans.", "Check dates, seating and charges."],
      ],
      enquiry: "Could you check banquet hall availability and share seating options and charges for my event?",
      action: "Enquire about the hall",
    },
  ] as const : []),
  {
    id: "meetings", label: "Meetings", title: "Meeting space",
    summary: "Ask about seating for your group.",
    photo: propertyPhotos.hero,
    entries: [
      ["meeting", "Meet at the hotel", "Guests can hold meetings on the property. Share your date, start time, expected duration and group size so the hotel can check the space for you.", "Share your date, group size and duration."],
    ],
    action: "Enquire about meetings",
    enquiry: "I’d like to hold a meeting at the hotel. Could you confirm space, seating arrangements and charges for my group?",
  },
] as const;

export const travel = [
  ["Station pickup & drop-off", "Share your station, train number, arrival or departure time, passenger count and luggage details.", "Could you check cab availability and the fare for a station pickup or drop-off?"],
  ["Local tour guide", "Choose the places you want to visit and tell us your dates, preferred language and how much time you have.", "Could you suggest a local guide for my holiday itinerary and confirm the guide’s fee?"],
  ["Vehicle for your itinerary", "Send your route, group size and preferred pickup time. Ask about seating, luggage space and what the quoted fare includes.", "Could you suggest a travel vehicle for my itinerary and confirm the total fare?"],
] as const;

export const facilityStops = [
  ...chapters.map(({ id, title, photo, summary }) => ({
    id, name: title, src: photo.src, line: summary,
    example: id === "restaurant" || id === "banquet",
  })),
  {
    id: "travel", name: "Travel assistance", src: `/assets/places/${place.image}.webp`,
    line: "Station transfers, local guides and vehicles.", example: false,
  },
];
