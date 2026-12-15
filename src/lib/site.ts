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
  instagram: "https://www.instagram.com/janzperformance/",
  facebook: "https://www.facebook.com/p/Janz-Performance-61586480675499/",
};

export const areas = ["Smallfield", "Horley", "Gatwick", "Crawley", "Surrey"];

/* Opening hours in UK time; [open, close] in hours, null = closed. Index 0 = Sunday. */
export const hours: ([number, number] | null)[] = [null, [9, 17], [9, 17], [9, 17], [9, 17], [9, 17], null];
export const hoursText = "Monday–Friday, 9am–5pm";

export const socials: { label: string; href: string; icon: "instagram" | "facebook" | "whatsapp" | "google" }[] = [
  { label: "Instagram", href: contact.instagram, icon: "instagram" },
  { label: "Facebook", href: contact.facebook, icon: "facebook" },
  { label: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
  { label: "Google reviews", href: contact.reviews, icon: "google" },
];

type L = { label: string; href: string };

/* Every service page, used for "other services" lists and the service tiles. */
export const services: { title: string; text: string; icon: IconName; href: string }[] = [
  { title: "Car & van servicing", text: "Car and van servicing to manufacturer schedule, on all makes.", icon: "wrench", href: "/services/car-servicing" },
  { title: "MOTs", text: "MOT preparation, repairs and test arrangements.", icon: "mot", href: "/services/mot" },
  { title: "Mechanical repairs", text: "Timing belts and chains, clutches, engines, brakes and suspension.", icon: "clutch", href: "/services/mechanical-repairs" },
  { title: "Diagnostics & electrical", text: "Advanced diagnostics, electrical, DPF and AdBlue fault finding.", icon: "diag", href: "/services/vehicle-diagnostics" },
  { title: "Air conditioning", text: "Air conditioning regas, diagnostics and repair.", icon: "snow", href: "/services/air-conditioning" },
  { title: "Wheel alignment", text: "Hunter Hawkeye alignment and motorsport geometry.", icon: "align", href: "/services/wheel-alignment" },
  { title: "Tyres", text: "Road Force balancing, leverless fitting, TPMS and track tyres.", icon: "tyre", href: "/services/tyres" },
  { title: "Fleet maintenance", text: "Company cars, vans and Class 7 commercial vehicles kept working.", icon: "van", href: "/fleet-maintenance" },
  { title: "Performance & motorsport", text: "Track and race car preparation, corner weighting and setup.", icon: "gauge", href: "/services/performance-track-preparation" },
  { title: "Fabrication & welding", text: "Aluminium, stainless and titanium welding and custom exhausts.", icon: "weld", href: "/services/fabrication-welding" },
  { title: "Restoration", text: "Vapour blasting, ultrasonic cleaning, powder coating and corrosion protection.", icon: "restore", href: "/services/restoration" },
  { title: "Recovery & delivery", text: "Vehicle recovery and delivery to and from the workshop.", icon: "tow", href: "/services/vehicle-recovery" },
];

/* Janz's own service list, grouped into categories. Shown on the home page and on each service page. */
export type ServiceCategory = { title: string; icon: IconName; href: string; pages: string[]; items: string[] };
export const serviceCategories: Record<"servicing" | "repairs" | "diagnostics" | "tyres" | "performance" | "fabrication", ServiceCategory> = {
  servicing: {
    title: "Servicing & maintenance",
    icon: "wrench",
    href: "/services/car-servicing",
    pages: ["car-servicing", "mot"],
    items: ["Car servicing", "Van servicing", "MOTs", "Gearbox and axle service", "Brake fluid flush", "General maintenance"],
  },
  repairs: {
    title: "Mechanical repairs",
    icon: "clutch",
    href: "/services/mechanical-repairs",
    pages: ["mechanical-repairs"],
    items: [
      "Timing belts and wet belts", "Timing chains", "Clutches and flywheels", "Engine repairs and replacements",
      "Cooling systems", "Exhaust systems", "Brakes", "Steering", "Suspension",
    ],
  },
  diagnostics: {
    title: "Diagnostics & electrical",
    icon: "diag",
    href: "/services/vehicle-diagnostics",
    pages: ["vehicle-diagnostics", "air-conditioning"],
    items: [
      "Advanced vehicle diagnostics", "Electrical fault finding", "DPF and AdBlue diagnostics", "Emissions repairs",
      "Battery and charging systems", "Air conditioning regas and diagnostics",
    ],
  },
  tyres: {
    title: "Tyres & alignment",
    icon: "tyre",
    href: "/services/wheel-alignment",
    pages: ["wheel-alignment", "tyres"],
    items: [
      "Hunter Hawkeye alignment system", "Hunter Road Force diagnostic wheel balancer", "Leverless tyre machine",
      "Puncture repairs", "TPMS sensors and diagnostics", "Performance and track tyres",
    ],
  },
  performance: {
    title: "Performance & motorsport",
    icon: "gauge",
    href: "/services/performance-track-preparation",
    pages: ["performance-track-preparation"],
    items: [
      "Track and race car preparation", "Corner weighting", "Motorsport geometry setup", "Coilover installation and ride height setup",
      "Performance brake upgrades", "Suspension upgrades", "Pre and post track day inspections",
    ],
  },
  fabrication: {
    title: "Fabrication & restoration",
    icon: "weld",
    href: "/services/fabrication-welding",
    pages: ["fabrication-welding", "restoration"],
    items: [
      "Aluminium, stainless and titanium welding", "Exhaust fabrication", "Custom projects", "Vapour blasting",
      "Mechanical component restoration", "Ultrasonic cleaning", "Powder coating", "Underbody corrosion protection",
      "Hot pressure washing",
    ],
  },
};

/* Fleet work, the third of the three service sections. */
export const fleetItems = [
  "Fleet servicing to manufacturer schedule", "Company cars and vans", "Class 7 commercial vehicles", "Electric and hybrid fleet vehicles",
  "MOT preparation and repairs", "Diagnostics and repairs", "Tyres and Hunter alignment", "Planned maintenance and records",
];

/* The three sections the work is split into, as Janz asked. */
export const serviceGroups: {
  id: string;
  title: string;
  tag: string;
  text: string;
  img: string;
  cta: string;
  href: string;
  categories: ServiceCategory[];
  items?: string[];
}[] = [
  {
    id: "everyday",
    title: "Servicing & repairs",
    tag: "01: Everyday",
    text: "Servicing, MOTs, repairs, diagnostics, tyres and alignment for cars and vans of every make, including electric and hybrid.",
    img: "/img/janz/ferrari-service-car-lift.webp",
    cta: "Book a service or repair",
    href: "/book?service=Full%20service",
    categories: [serviceCategories.servicing, serviceCategories.repairs, serviceCategories.diagnostics, serviceCategories.tyres],
  },
  {
    id: "fleet",
    title: "Fleet maintenance",
    tag: "02: Business",
    text: "Company cars, vans and Class 7 commercial vehicles kept safe, legal and earning, with clear decisions on cost and downtime.",
    img: "/img/janz/fleet-servicing.webp",
    cta: "Fleet maintenance",
    href: "/fleet-maintenance",
    categories: [],
    items: fleetItems,
  },
  {
    id: "performance",
    title: "Performance, track & fabrication",
    tag: "03: Performance",
    text: "Track and race car preparation, motorsport setup, specialist welding, fabrication and restoration, by people who drive on track.",
    img: "/img/janz/bmw-nurburgring.webp",
    cta: "Talk to us about your project",
    href: "/book?service=Performance%20%2F%20track%20prep",
    categories: [serviceCategories.performance, serviceCategories.fabrication],
  },
];

export const menu: { title: string; href: string; links: L[] }[] = [
  {
    title: "Servicing & repairs",
    href: "/services",
    links: [
      { label: "Book online", href: "/book" },
      { label: "Car & van servicing", href: "/services/car-servicing" },
      { label: "MOTs", href: "/services/mot" },
      { label: "Mechanical repairs", href: "/services/mechanical-repairs" },
      { label: "Diagnostics & electrical", href: "/services/vehicle-diagnostics" },
      { label: "Air conditioning", href: "/services/air-conditioning" },
      { label: "Hunter wheel alignment", href: "/services/wheel-alignment" },
      { label: "Tyres", href: "/services/tyres" },
      { label: "All services", href: "/services" },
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
    title: "Performance & fabrication",
    href: "/services/performance-track-preparation",
    links: [
      { label: "Performance & motorsport", href: "/services/performance-track-preparation" },
      { label: "Fabrication & welding", href: "/services/fabrication-welding" },
      { label: "Restoration", href: "/services/restoration" },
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

/* Vehicles we work on, scrolling under the hero banner. */
export const vehicleStrip: { label: string; icon: IconName }[] = [
  { label: "All makes & models", icon: "car" },
  { label: "Electric vehicles", icon: "plug" },
  { label: "Hybrids", icon: "bolt" },
  { label: "Vans & LCVs", icon: "van" },
  { label: "Class 7 commercial vehicles", icon: "van" },
  { label: "Company fleets", icon: "chart" },
  { label: "Performance cars", icon: "gauge" },
  { label: "Track & race cars", icon: "align" },
  { label: "Classic & modified", icon: "restore" },
];

/* Partners Janz wants shown: just these two. */
export const partners: { name: string; role: string; logo?: string; invert?: boolean }[] = [
  { name: "Hunter Engineering", role: "Alignment & wheel balancing", logo: "/img/janz/Hunter-Engineering-Logo.png" },
  { name: "Nankang Tyres", role: "Authorised dealer", logo: "/img/janz/nankang-logo-white-v2.png", invert: true },
];

/* Workshop equipment. Swap `img` for Janz's own equipment photos when they arrive. */
export const equipment: { title: string; text: string; icon: IconName; img?: string }[] = [
  { title: "Hunter Hawkeye alignment", text: "Camera-based alignment with before-and-after reports, set to factory or motorsport geometry.", icon: "align", img: "/img/janz/bmw-wheel-alignment-ramp.webp" },
  { title: "Hunter Road Force balancer", text: "Finds vibrations a standard balancer misses by loading the tyre like the road does.", icon: "tyre" },
  { title: "Leverless tyre machine", text: "Fits low-profile and expensive wheels without levers touching the rim.", icon: "wrench" },
  { title: "Corner weighting", text: "Scales and setup for track and race cars, alongside motorsport geometry.", icon: "gauge" },
  { title: "TIG welding", text: "Aluminium, stainless and titanium welding for exhausts and one-off parts.", icon: "weld", img: "/img/janz/tig-welding.webp" },
  { title: "Vapour blasting & ultrasonic cleaning", text: "Component restoration without the harsh finish of dry blasting.", icon: "restore" },
];

/* Services offered in the booking flow. */
export const bookingServices = [
  "Full service", "Interim service", "Van service", "MOT", "Diagnostics", "Wheel alignment", "Tyres",
  "Mechanical repairs", "Air conditioning", "Performance / track prep", "Fabrication / welding", "Restoration", "Fleet vehicle", "Other",
];

/* Makes shown as plain wordmarks under the partners strip (no third-party logo files).
   Janz works on every make; these are examples, followed by "+ every other make". */
export const makes = [
  "BMW", "Ferrari", "Porsche", "Mercedes-Benz", "Audi", "Volkswagen", "Tesla", "Toyota",
  "Mazda", "Ford", "Renault", "Land Rover", "Vauxhall", "Nissan", "Iveco", "Peugeot",
];

/* Hero banner: Janz workshop photos crossfading. Swap in Janz's equipment photos when they arrive. */
export const heroSlides = [
  "/img/janz/bmw-m2-workshop.webp",
  "/img/janz/bmw-wheel-alignment-ramp.webp",
  "/img/janz/supercar-lineup.webp",
  "/img/janz/tig-welding.webp",
];
