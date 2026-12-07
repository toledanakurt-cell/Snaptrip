export const BRAND = {
  black: "#08070a",
  violet: "#a667ff",
  white: "#ffffff",
  secondary: "#18151d",
  muted: "#b8b3c1",
};

export const NAV_LINKS = [
  ["Home", "#home"], ["Camera bundles", "#bundles"], ["How it works", "#how-it-works"], ["About us", "#about"], ["Contact", "#contact"],
];

export const RENTAL_PRESETS = [
  { days: 3, label: "3 days" },
  { days: 5, label: "5 days" },
  { days: 7, label: "7 days" },
];

const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const BUNDLES = [
  {
    id: "wedding", number: "01", name: "Wedding Bundle", use: "Weddings · Portraits", label: "FOR THE BIG DAY",
    description: "A considered setup for heartfelt portraits, ceremonies and reception photographs.",
    longDescription: "Give the big day the detail it deserves. This full-frame mirrorless setup pairs a versatile zoom with a portrait lens and flash for ceremonies, portraits and reception coverage.",
    inclusions: ["Full-frame mirrorless camera body", "24–70mm lens", "85mm portrait lens", "Flash"],
    image: photo("photo-1516035069371-29a1b244cc32", 1400), alt: "Mirrorless camera ready for wedding photography",
  },
  {
    id: "beach", number: "02", name: "Beach Trips Bundle", use: "Beach · Water activities", label: "MADE FOR THE WATER",
    description: "Take the fun into the water with an action-ready, waterproof setup.",
    longDescription: "Made for sandy shores, swimming and snorkeling. An action camera, waterproof case, floating handle and extra battery help you stay ready for the next splash.",
    inclusions: ["GoPro action camera", "Waterproof case", "Floating handle", "Extra battery"],
    image: photo("photo-1500375592092-40eb2168fd21", 1400), alt: "Clear ocean water and beach waves",
  },
  {
    id: "vlogging", number: "03", name: "Vlogging Bundle", use: "Travel · Video creation", label: "ROLL WITH IT",
    description: "A compact kit for smooth travel footage, quick stories and on-the-go creators.",
    longDescription: "Keep your travel stories moving with a compact stabilized camera, mini tripod and wireless microphone. Designed for travelers and creators who want smooth walking footage and clear audio.",
    inclusions: ["DJI Osmo Pocket 3", "Mini tripod", "Wireless microphone"],
    image: photo("photo-1492619375914-88005aa9e8fb", 1400), alt: "Compact video camera rig for vlogging",
  },
  {
    id: "sports", number: "04", name: "Sports Bundle", use: "Sports · Action", label: "CATCH THE ACTION",
    description: "Bring fast-moving moments closer with quick focus and a telephoto lens.",
    longDescription: "Follow the action from the sidelines. A fast-autofocus mirrorless body and telephoto lens are paired with extra batteries so you can stay ready for the moments that move fast.",
    inclusions: ["Fast-autofocus mirrorless camera", "Telephoto lens", "Extra batteries"],
    image: photo("photo-1461896836934-ffe607ba8211", 1400), alt: "Athlete sprinting on a track",
  },
];

export const FAQS = [
  ["What is SnapTrip?", "SnapTrip is an online camera rental business that gives travelers and event-goers access to selected photography equipment for an agreed rental period."],
  ["How does camera rental work?", "Choose a bundle and rental dates, then send an inquiry. SnapTrip will manually confirm availability, pricing, security requirements and delivery arrangements before a rental is confirmed. No automatic renewal is implied by a rental period."],
  ["What camera bundles are available?", "The current catalog foundation includes Wedding, Beach Trips, Vlogging and Sports bundles. Exact availability is subject to confirmation."],
  ["Can I choose my own rental duration?", "Yes. You can choose a demonstration preset of 3, 5 or 7 days, or enter custom start and end dates. Presets may change as the business finalizes its policies."],
  ["How much does renting equipment cost?", "Pricing is provided through a personalized quotation. Final rental prices have not been set in this prototype."],
  ["Is a security deposit required?", "A refundable security deposit may apply. Any amount and terms will be confirmed during the manual booking process."],
  ["Is identity verification necessary?", "Identity verification may be required, including a valid government-issued ID. Any checks are handled securely during manual confirmation; this demo does not collect ID documents."],
  ["How will the equipment be delivered?", "Standard and express delivery options are available for inquiry. Express service and all arrangements are subject to courier availability and confirmation."],
  ["Can I track my delivery?", "Tracking information may be provided when available. The tracking interface on this page is a demonstration and is not connected to a courier."],
  ["How do I return the equipment?", "You arrange the return after the rental period using the instructions SnapTrip provides after confirmation. Automatic courier pickup is not assumed."],
  ["What happens if equipment is damaged?", "Equipment condition is documented before dispatch and gear should be returned in the agreed condition. Any damage reporting steps and applicable terms are confirmed with your booking."],
  ["Can I request a quotation before confirming my rental?", "Yes. The inquiry form is designed to request a personalized quote. An inquiry is not a reservation; availability, price and final arrangements require confirmation."],
];
