// Each row has a stable photo key, title, interest, summary and optional map target.
type Row = [string, string, string, string, string?];

// Approximate road-distance bands from Sitamarhi town. Nepal uses the supplied trip estimates.
function region(area: string, rows: Row[], band: 0 | 1 | 2 | 3 = 1) {
  return rows.map(([id, name, interest, description, map]) => ({
    id, name, area, interest, description, band,
    map: map || `${name}, ${area}`,
  }));
}

export const destinations = [
  ...region("Sitamarhi", [
    ["punaura","Punaura Dham","Pilgrimage","Tradition honours this temple complex as Sita’s birthplace. Look for the idols of Ram, Lakshman and Janaki."],
    ["sit","Janaki Mandir","Pilgrimage","The town temple draws devotees for Ram Navami, Janaki Navami and Vivah Panchami.","Janaki Mandir, Sitamarhi town, Bihar, India"],
    ["kund","Janaki Kund","Pilgrimage","Pilgrims bathe and perform rituals at this sacred pond beside Punaura Dham.","Janaki Kund, Punaura Dham, Sitamarhi"],
    ["urbija","Urbija Kund","Pilgrimage","Local tradition links this town pond to the discovery of Sita in the earth."],
    ["hal","Haleshwar Sthan","Pilgrimage","Tradition says King Janak worshipped Shiva here before ploughing the field."],
    ["panth","Panth Pakar","Heritage","An old tree marks the spot where Sita’s palanquin is said to have rested."],
    ["fest","Festivals and fairs","Arts & festivals","Ram Navami Mela, Janaki Navami (Sita Navami) and Vivah Panchami bring crowds to the town’s temples.","Janaki Mandir, Sitamarhi, Bihar"],
    ["border","Bhittamore border","Local life","Explore the market at this gateway to Janakpur in Nepal.","Bhitthamore, Sitamarhi, Bihar"],
  ], 0),
  ...region("Madhubani", [
    ["art","Madhubani painting villages","Arts & festivals","Visit Ranti and Jitwarpur to meet Mithila artists and explore local painting traditions.","Ranti, Madhubani, Bihar"],
    ["kapil","Kapileshwar Sthan","Pilgrimage","The Shiva temple draws especially large gatherings during Shravan."],
    ["ugna","Ugna Mahadev","Pilgrimage","Ugna Dham brings together stories of Shiva and the Maithili poet Vidyapati."],
    ["sabha","Saurath Sabha Gachhi","Arts & festivals","This grove is known for a centuries-old Maithil Brahmin marriage gathering."],
  ]),
  ...region("Darbhanga", [
    ["fort","Darbhanga Fort & Nargona Palace","Heritage","Explore the fort walls and palace architecture associated with the Darbhanga Raj.","Darbhanga Fort, Bihar"],
    ["shyam","Shyama Mai Temple","Pilgrimage","A Kali shrine stands on the royal cremation grounds."],
    ["kank","Kankali Mandir","Pilgrimage","An old Mithila shrine to include on a tour of Darbhanga’s temples."],
    ["museum","Chandradhari Museum","Heritage","Explore art, antiques and objects from royal collections."],
    ["bird","Kusheshwar Asthan Bird Sanctuary","Nature","Winter brings migratory birds to these wetlands."],
  ]),
  ...region("East Champaran", [
    ["kes","Kesaria Stupa","Heritage","The massive terraced Buddhist stupa rises in concentric layers."],
    ["arer","Lauriya Areraj","Heritage","Pair the Ashokan pillar with a visit to Someshwarnath Shiva temple.","Ashoka Pillar, Areraj, Bihar"],
    ["mot","Motihari Gandhi Smarak","Heritage","Trace the history of Gandhi’s Champaran movement at this memorial."],
  ]),
  ...region("West Champaran", [
    ["nand","Lauriya Nandangarh","Heritage","An Ashokan pillar and ancient burial mounds mark this archaeological landscape."],
  ], 1),
  ...region("West Champaran", [
    ["tiger","Valmiki Tiger Reserve","Nature","Explore forest and river habitats on a safari, looking for birds and signs of tigers."],
    ["ashram","Valmiki Ashram & Triveni Sangam","Pilgrimage","Explore the Gandak confluence and the tradition surrounding sage Valmiki’s ashram across the border.","Triveni Sangam, Valmiki Nagar"],
    ["dam","Valmiki Nagar Barrage","Nature","Look across the Gandak River towards the Nepal border.","Gandak Barrage, Valmiki Nagar"],
  ], 2),
  ...region("Vaishali", [
    ["pillar","Ashoka Pillar & Buddha Relic Stupa","Heritage","Begin at Kolhua’s Ashokan pillar and continue to the relic stupa in Vaishali.","Ashoka Pillar, Kolhua, Bihar"],
    ["tank","Abhishek Pushkarini","Heritage","This ancient tank was associated with the coronation rituals of the Lichchhavi republic."],
    ["peace","Vishwa Shanti Stupa","Pilgrimage","A modern white peace pagoda on Vaishali’s Buddhist circuit."],
  ]),
  ...region("Sonepur", [
    ["hari","Harihar Nath Temple","Pilgrimage","The shrine honours Hari-Hara, a form uniting Vishnu and Shiva."],
    ["mela","Sonepur Mela","Arts & festivals","The seasonal cattle fair usually takes place around November. Check dates before visiting."],
  ]),
  ...region("Patna", [
    ["golghar","Golghar","Heritage","Twin staircases wrap around the domed granary near Gandhi Maidan."],
  ]),
  ...region("Nalanda", [
    ["nal","Nalanda University ruins","Heritage","Explore the ancient Buddhist monasteries, Nalanda Museum and Xuanzang Memorial Hall.","Nalanda Mahavihara ruins, Bihar"],
    ["raj","Rajgir","Nature","Visit Griddhakuta Hill, Venu Vana, Brahmakund hot springs and the ropeway to Vishwa Shanti Stupa.","Rajgir, Bihar"],
    ["paw","Pawapuri Jal Mandir","Pilgrimage","A Jain temple in a lotus pond commemorates Mahavira’s attainment of nirvana."],
  ], 2),
  ...region("Gaya", [
    ["bodh","Bodh Gaya","Pilgrimage","Visit Mahabodhi Temple, the Bodhi Tree, the Great Buddha Statue and international monasteries.","Mahabodhi Temple, Bodh Gaya, Bihar"],
  ], 2),
  ...region("Nepal", [
    ["janak","Janaki Mandir, Janakpur","Pilgrimage","Visit Nau Lakha Mandir, Ram Mandir, Vivah Mandap and the Ganga Sagar and Dhanush Sagar ponds. Continue to Dhanush Dham.","Janaki Mandir, Janakpur, Nepal"],
    ["jal","Jaleshwar","Pilgrimage","Jaleshwar Mahadev Temple is the town’s historic Shiva shrine.","Jaleshwar Mahadev Temple, Nepal"],
    ["gadh","Gadhimai Temple, Bariyarpur","Pilgrimage","This Shakti temple hosts a major religious festival."],
  ], 1),
  ...region("Nepal", [
    ["chit","Chitwan National Park","Nature","Plan a wildlife safari or canoe ride and explore Tharu culture. The park is home to rhinos and tigers."],
    ["kath","Kathmandu","Heritage","Start in Durbar Square for a walk among the old city’s temples and palaces.","Kathmandu Durbar Square, Nepal"],
  ], 2),
  ...region("Nepal", [
    ["lum","Lumbini","Pilgrimage","Visit the Maya Devi Temple and sacred garden at the birthplace of the Buddha."],
    ["pok","Pokhara","Nature","Follow the shoreline of Phewa Lake for views across the water.","Phewa Lake, Pokhara, Nepal"],
  ], 3),
];
