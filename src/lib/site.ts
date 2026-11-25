import type { IconName } from "@/components/icons";

/* All Janz Performance content, taken from janzperformance.co.uk. */

export const SITE_URL = "https://www.janzperformance.co.uk";

/* Every page now lives in this project, so relative paths stay local.
   Kept as a helper so external links (http, tel:, mailto:) and local paths go through one place. */
export const jf = (path: string) => path;

export const contact = {
  name: "Janz Performance",
  tagline: "Everyday servicing. Performance expertise.",
  phone: "01342 821026",
  tel: "tel:+441342821026",
  mobile: "07985 237398",
  mobileTel: "tel:+447985237398",
  whatsapp: "https://wa.me/447985237398?text=Hi%20Janz%20Performance%2C%20I%27d%20like%20to%20ask%20about%20a%20job.",
  email: "janzperformance@hotmail.com",
  address: "Unit 3, Burstow Lodge Business Centre, Rookery Lane, Smallfield RH6 9BD",
  addressLine1: "Unit 3, Burstow Lodge Business Centre",
  addressLine2: "Rookery Lane, Smallfield RH6 9BD",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Burstow+Lodge+Business+Centre+Rookery+Lane+Smallfield+RH6+9BD",
  mapEmbed: "https://www.google.com/maps?q=Burstow+Lodge+Business+Centre,+Rookery+Lane,+Smallfield,+RH6+9BD&z=14&output=embed",
  reviews: "https://www.google.com/search?q=janz+performance+reviews#lrd=0x4875fb887d376051:0x8e1fc449d04b1df9,1,,,,",
  ebay: "https://www.ebay.co.uk/str/martsparts17",
  instagram: "https://www.instagram.com/janzperformance/",
};

export const areas = ["Smallfield", "Horley", "Gatwick", "Crawley", "Surrey"];

/* Opening hours in UK time; [open, close] in hours, null = closed. Index 0 = Sunday. */
export const hours: ([number, number] | null)[] = [null, [9, 17], [9, 17], [9, 17], [9, 17], [9, 17], null];
export const hoursText = "Monday–Friday, 9am–5pm";

export const socials: { label: string; href: string; icon: "instagram" | "whatsapp" | "ebay" | "google" }[] = [
  { label: "Instagram", href: contact.instagram, icon: "instagram" },
  { label: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
  { label: "eBay store", href: contact.ebay, icon: "ebay" },
  { label: "Google reviews", href: contact.reviews, icon: "google" },
];

type L = { label: string; href: string };

/* The 12 services on the live site, with their real page links. */
export const services: { title: string; text: string; icon: IconName; href: string }[] = [
  { title: "Car servicing", text: "Interim, full and major servicing to manufacturer specification.", icon: "wrench", href: "/services/car-servicing" },
  { title: "MOTs", text: "MOT preparation, repairs and test arrangements.", icon: "mot", href: "/services/mot" },
  { title: "Wheel alignment", text: "Hunter wheel alignment and custom geometry setups.", icon: "align", href: "/services/wheel-alignment" },
  { title: "Tyres", text: "Road, performance and track tyres, fitting, balancing and TPMS.", icon: "tyre", href: "/services/tyres" },
  { title: "Diagnostics", text: "Autel diagnostic scans and electrical fault finding.", icon: "diag", href: "/services/vehicle-diagnostics" },
  { title: "Mechanical repairs", text: "Brakes, suspension, clutches and engine work.", icon: "clutch", href: "/services/mechanical-repairs" },
  { title: "Air conditioning", text: "Air conditioning service, regas and repair.", icon: "snow", href: "/services/air-conditioning" },
  { title: "Fleet servicing", text: "Company cars and light commercial vehicles kept working.", icon: "van", href: "/fleet-maintenance" },
  { title: "Performance & track", text: "Performance upgrades, setup and track preparation.", icon: "gauge", href: "/services/performance-track-preparation" },
  { title: "Fabrication & welding", text: "Custom exhausts, specialist welding and one-off parts.", icon: "weld", href: "/services/fabrication-welding" },
  { title: "Restoration", text: "Mechanical and component restoration.", icon: "restore", href: "/services/restoration" },
  { title: "Recovery & delivery", text: "Vehicle recovery and delivery to and from the workshop.", icon: "tow", href: "/services/vehicle-recovery" },
];

export const menu: { title: string; href: string; links: L[] }[] = [
  {
    title: "Servicing & repairs",
    href: "/services",
    links: [
      { label: "Book online", href: "/book" },
      { label: "Car servicing", href: "/services/car-servicing" },
      { label: "MOTs", href: "/services/mot" },
      { label: "Mechanical repairs", href: "/services/mechanical-repairs" },
      { label: "Diagnostics & fault finding", href: "/services/vehicle-diagnostics" },
      { label: "Air conditioning", href: "/services/air-conditioning" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Wheels & tyres",
    href: "/services/wheel-alignment",
    links: [
      { label: "Hunter wheel alignment", href: "/services/wheel-alignment" },
      { label: "Custom geometry setups", href: "/services/wheel-alignment" },
      { label: "Road & track tyres", href: "/services/tyres" },
      { label: "TPMS & puncture repair", href: "/services/tyres" },
    ],
  },
  {
    title: "Performance",
    href: "/services/performance-track-preparation",
    links: [
      { label: "Performance & track prep", href: "/services/performance-track-preparation" },
      { label: "Fabrication & welding", href: "/services/fabrication-welding" },
      { label: "Restoration", href: "/services/restoration" },
      { label: "Shop parts on eBay", href: contact.ebay },
    ],
  },
  {
    title: "Fleet",
    href: "/fleet-maintenance",
    links: [
      { label: "Fleet maintenance", href: "/fleet-maintenance" },
      { label: "Book a fleet vehicle", href: "/book?service=Fleet%20vehicle" },
      { label: "Recovery & delivery", href: "/services/vehicle-recovery" },
    ],
  },
  {
    title: "About",
    href: "/about-us",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Gallery", href: "/gallery" },
      { label: "Google reviews", href: contact.reviews },
      { label: "Contact us", href: "/contact-us" },
      { label: "Privacy notice", href: "/privacy" },
    ],
  },
];

/* ---------- Added sections: parts strip, products, partners, booking ---------- */

/* Parts that scroll under the hero banner. */
export const partsStrip: { label: string; icon: IconName }[] = [
  { label: "Brake discs & pads", icon: "brake" },
  { label: "Engine oil", icon: "oil" },
  { label: "Oil & air filters", icon: "filter" },
  { label: "Batteries", icon: "battery" },
  { label: "Exhaust systems", icon: "exhaust" },
  { label: "Clutch kits", icon: "clutch" },
  { label: "Timing belts", icon: "belt" },
  { label: "Suspension", icon: "suspension" },
  { label: "Road & track tyres", icon: "tyre" },
  { label: "Wiper blades", icon: "wiper" },
  { label: "Bulbs", icon: "bulb" },
  { label: "Brake fluid", icon: "drop" },
];

/* Regular, always-in-stock products. PLACEHOLDER names and prices: confirm with Martin. */
export const products: { name: string; note: string; price: string; icon: IconName; tag?: string }[] = [
  { name: "Fully synthetic engine oil 5L", note: "Manufacturer-approved grades", price: "£39.99", icon: "oil", tag: "Best seller" },
  { name: "Service filter kit", note: "Oil, air, cabin and fuel filters", price: "£29.99", icon: "filter" },
  { name: "Brake pads (axle set)", note: "Road and fast-road compounds", price: "£34.99", icon: "brake" },
  { name: "Brake discs (pair)", note: "Coated, vented and solid", price: "£59.99", icon: "brake" },
  { name: "Nankang tyres", note: "Road, performance and track: authorised dealer", price: "£69.99", icon: "tyre", tag: "Authorised dealer" },
  { name: "Car battery", note: "Standard, AGM and EFB", price: "£89.99", icon: "battery" },
  { name: "Wiper blades (pair)", note: "Flat aero blades, all sizes", price: "£19.99", icon: "wiper" },
  { name: "Bulb kit", note: "Headlight, indicator and brake bulbs", price: "£9.99", icon: "bulb" },
];

/* Manufacturers we deal with (confirmed on the live site). Add more as Martin confirms them. */
export const partners: { name: string; role: string; logo?: string; invert?: boolean }[] = [
  { name: "Hunter Engineering", role: "Wheel alignment equipment", logo: "/img/janz/Hunter-Engineering-Logo.png" },
  { name: "Nankang Tyres", role: "Authorised dealer", logo: "/img/janz/nankang-logo-white-v2.png", invert: true },
  { name: "Autel", role: "Diagnostic systems" },
];

/* Services offered in the booking flow. */
export const bookingServices = [
  "Full service", "Interim service", "MOT", "Diagnostics", "Wheel alignment", "Tyres",
  "Mechanical repairs", "Air conditioning", "Performance / track prep", "Fabrication / welding", "Fleet vehicle", "Other",
];

/* Makes we work on, shown as plain wordmarks under the partners strip (no third-party logo files).
   BMW, Ferrari, Mazda, Renault, Toyota and VW appear in the Janz gallery; the rest are common makes to confirm with Martin. */
export const makes = [
  "BMW", "Ferrari", "Porsche", "Mercedes-Benz", "Audi", "Volkswagen", "Mazda",
  "Toyota", "Ford", "Renault", "Land Rover", "Vauxhall", "Nissan", "Honda",
];

/* Hero banner. Set heroVideo to "/video/<file>.mp4" once Janz supplies its own workshop clip;
   until then the hero crossfades these Janz photos. */
export const heroVideo: string | null = null;
export const heroSlides = [
  "/img/janz/bmw-m2-workshop.webp",
  "/img/janz/bmw-wheel-alignment-ramp.webp",
  "/img/janz/supercar-lineup.webp",
  "/img/janz/tig-welding.webp",
];
