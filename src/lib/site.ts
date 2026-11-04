/* All JF Automotive content and real page links, taken from jfautomotive.co.uk.
   Relative paths are resolved against the live site with `jf()`. */

export const JF = "https://jfautomotive.co.uk";
export const jf = (path: string) => (path.startsWith("http") || path.startsWith("tel:") || path.startsWith("mailto:") ? path : JF + path);

export const contact = {
  phone: "01622 321500",
  tel: "tel:+441622321500",
  whatsapp: "https://wa.me/441622321500",
  email: "sales@jfautomotive.co.uk",
  address: "Unit 31 Integra, Parkwood Industrial Estate, Bircholt Road, Maidstone, Kent ME15 9GQ",
  directions: "https://www.google.com/maps/dir/?api=1&destination=51.2355911,0.5622108",
  mapEmbed: "https://www.google.com/maps?q=51.2355911,0.5622108&z=14&output=embed",
  reviews: "https://www.google.com/search?q=jf+automotive+reviews",
  portal: "https://portal.jfautomotive.co.uk",
};

/* Opening hours in UK time; [open, close] in hours, null = closed. Index 0 = Sunday. */
export const hours: ([number, number] | null)[] = [null, [8, 17], [8, 17], [8, 17], [8, 17], [8, 17], [8, 13]];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/jfautomotive" },
  { label: "Instagram", href: "https://www.instagram.com/jfautomotive/" },
  { label: "YouTube", href: "https://www.youtube.com/user/JFAutomotiveltd/videos?view=0" },
  { label: "TikTok", href: "https://www.tiktok.com/@jfautomotive?lang=en" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/jf-automotive/" },
  { label: "X", href: "https://twitter.com/JFAutomotive" },
];

type L = { label: string; href: string };

export const menu: { title: string; href: string; links: L[] }[] = [
  {
    title: "Tuning",
    href: "/tuning-parts/",
    links: [
      { label: "Figures for your car", href: "/tuning-parts/" },
      { label: "Stage 1, 2 and 3", href: "/stage-1-2-3-tuning/" },
      { label: "Car remapping", href: "/car-remapping/" },
      { label: "All makes we tune", href: "/vehicle-hub/" },
      { label: "Rolling road sessions", href: "/rolling-road/" },
      { label: "Mobile tuning", href: "/mobile-tuning-service/" },
      { label: "Find a dealer near you", href: "/jfa-dealer-locator/" },
      { label: "Gearbox tuning", href: "/product/gearbox-tuning/" },
      { label: "Motorhome tuning", href: "/services/motorhome-tuning/" },
      { label: "Fleet and taxi tuning", href: "/services/fleet-tuning/" },
      { label: "USA tuning", href: "/usa-ecu-remapping-tuning-services/" },
      { label: "AdBlue delete", href: "/adblue-delete-and-removal/" },
      { label: "Home tuning tools", href: "/services/switchable-home-tuning/" },
      { label: "Adaptive tuning box", href: "/case-studies/jfa-speed-buster/" },
      { label: "Exhaust systems", href: "/exhaust-system/" },
    ],
  },
  {
    title: "Servicing & repairs",
    href: "/services/car-servicing-maidstone/",
    links: [
      { label: "Car servicing", href: "/services/car-servicing-maidstone/" },
      { label: "Gearbox oil change", href: "/services/car-servicing-maidstone/gearbox-oil-change/" },
      { label: "Air-con regas", href: "/car-air-con-regas-maidstone/" },
      { label: "Wheel alignment", href: "/services/car-servicing-maidstone/wheel-alignment/" },
      { label: "Repairs and diagnostics", href: "/services/car-servicing-maidstone/repairs/" },
      { label: "AdBlue repair", href: "/adblue-delete-and-removal/" },
      { label: "Ghost immobiliser", href: "/services/autowatch-ghost-immobiliser/" },
      { label: "Warranty plans", href: "/services/warranty/" },
      { label: "Paint protection film", href: "/rgva/paint-protection-film/" },
      { label: "Paintless dent removal", href: "/paintless-dent-removal/" },
      { label: "All our services", href: "/services/" },
    ],
  },
  {
    title: "Parts & exhausts",
    href: "/tuning-parts/",
    links: [
      { label: "Exhaust systems", href: "/exhaust-system/" },
      { label: "Alloy wheels", href: "/alloy-wheels/" },
      { label: "Suspension", href: "/product-category/suspension/" },
      { label: "Induction kits", href: "/product-category/induction-kit/" },
      { label: "Air filters", href: "/product-category/air-filters/" },
      { label: "Intercoolers", href: "/product-category/intercooler/" },
      { label: "Brakes", href: "/product-category/brakes/" },
      { label: "Gauges", href: "/product-category/gauges/" },
      { label: "Hoses and pipework", href: "/product-category/hoses/" },
      { label: "Exhaust valve modules", href: "/product-category/exhaust-modules/" },
      { label: "EV products", href: "/product-category/ev-products/" },
      { label: "Finance options", href: "/finance-options/" },
    ],
  },
  {
    title: "Help centre",
    href: "/knowledge/",
    links: [
      { label: "Common questions", href: "/knowledge/topic/common-questions/" },
      { label: "How your car will drive", href: "/knowledge/topic/driveability/" },
      { label: "Sound and character", href: "/knowledge/topic/sound/" },
      { label: "Fault code lookup", href: "/knowledge/fault-code-lookup/" },
      { label: "30-day money-back guarantee", href: "/knowledge/money-back-guarantee/" },
      { label: "Dealer troubleshooting", href: "/knowledge/topic/dealer-troubleshooting/" },
      { label: "All 60 articles", href: "/knowledge/" },
    ],
  },
  {
    title: "About",
    href: "/about/",
    links: [
      { label: "About us", href: "/about/" },
      { label: "Meet the team", href: "/meet-the-team/" },
      { label: "Our rolling road", href: "/rolling-road/" },
      { label: "Reviews", href: "/reviews/" },
      { label: "News", href: "/news/" },
      { label: "Contact us", href: "/contact/" },
      { label: "Jobs at JFA", href: "/jobs-at-jfautomotive/" },
    ],
  },
  {
    title: "Trade & dealers",
    href: "/dealers/",
    links: [
      { label: "Tuning file service", href: "/dealers/tuning-file-service/" },
      { label: "File prices", href: "/dealers/chip-tuning-file-prices/" },
      { label: "Tools we supply", href: "/dealers/chip-tuning-tools/" },
      { label: "Dealer portal", href: "https://portal.jfautomotive.co.uk" },
      { label: "Become a dealer", href: "/dealers/tuning-files-contact/" },
      { label: "Dealer troubleshooting", href: "/knowledge/" },
    ],
  },
];

const S = "/services/car-servicing-maidstone/";
export const servicingMakes: L[] = [
  { label: "Abarth", href: S + "abarth-servicing/" },
  { label: "Audi", href: S + "audi-service-maidstone/" },
  { label: "BMW", href: S + "bmw-servicing-maidstone/" },
  { label: "Cupra", href: S + "cupra-service/" },
  { label: "Jaguar", href: S + "jaguar-service/" },
  { label: "Land Rover", href: S + "land-rover-service/" },
  { label: "McLaren", href: S + "mclaren-service/" },
  { label: "Mercedes", href: S + "mercedes-benz-servicing-maidstone/" },
  { label: "Mini", href: S + "mini-service/" },
  { label: "Porsche", href: S + "porsche-service/" },
  { label: "Seat", href: S + "seat-service/" },
  { label: "Skoda", href: S + "skoda-service/" },
  { label: "Tesla", href: S + "tesla-service/" },
  { label: "Toyota", href: S + "toyota-service/" },
  { label: "VW", href: S + "vw-servicing-maidstone/" },
];

export const popular: (L & { logo: string; note: string })[] = [
  { label: "VW Golf Mk8 R", href: "/case-studies/vw-golf-mk8-r-ecu-remap-and-tuning/", logo: "volkswagen-logo-e1713193518572.png", note: "EA888.4 2.0 TSI" },
  { label: "BMW M3 G80", href: "/case-studies/bmw-m3-g80-tuning/", logo: "bmw-logo-e1713257110767.png", note: "S58 twin-turbo" },
  { label: "Audi RS3 8Y", href: "/case-studies/audi-rs3-8y-2020/", logo: "audi-logo.png", note: "2.5 TFSI five-cylinder" },
  { label: "Toyota GR Yaris", href: "/case-studies/toyota-yaris-gr-1-6t-2020/", logo: "toyota-logo-e1713257400861.png", note: "G16E-GTS 1.6T" },
];

/* Makes with their logo, tuning page and the models JF has case studies for. */
export const makes: { name: string; logo: string; href: string; models: L[] }[] = [
  { name: "Abarth", logo: "abarth-logo-e1713257044605.png", href: "/tuning-part/abarth/", models: [
    { label: "124", href: "/case-studies/abarth-124-tuning/" },
    { label: "260BHP Conversion", href: "/case-studies/jfa260/" },
    { label: "500 / 595 / 695", href: "/abarth-tuning/" },
  ] },
  { name: "Alfa Romeo", logo: "alfa-romeo-logo-e1713257003679.png", href: "/tuning-part/alfa-romeo/", models: [
    { label: "Giulia Quadrifoglio", href: "/case-studies/alfa-romeo-guilia-quadrifoglio-tuning/" },
    { label: "Stelvio", href: "/case-studies/stelvio-n-ring/" },
  ] },
  { name: "Audi", logo: "audi-logo.png", href: "/tuning-part/audi/", models: [
    { label: "S-Tronic Gearbox Tune", href: "/case-studies/vag-dsg-s-tronic-tuning/" },
    { label: "S3 8Y", href: "/case-studies/vw-golf-mk8-r-ecu-remap-and-tuning/" },
    { label: "R8 4S Gen 2/3", href: "/case-studies/audi-r8-v10-4s-2015-2019-engine-ecu-remapping-tuning/" },
    { label: "RS3 8V (2015-2017)", href: "/case-studies/audi-rs3-8v-2015-2017/" },
    { label: "RS3 8V (2017-2019)", href: "/case-studies/audi-rs3-8v-2017/" },
    { label: "RS3 8Y (2020-On)", href: "/case-studies/audi-rs3-8y-2020/" },
    { label: "RS4 B9 (2018-On)", href: "/case-studies/audi-rs4-rs5-tuning-ecu-remapping/" },
    { label: "RS6 / RS7 C7 (2010-2018)", href: "/case-studies/audi-rs6-rs7-c7-2011-2018/" },
    { label: "RS6 / RS7 C8 (2019-On)", href: "/case-studies/audi-rs6-rs7-c8-2019/" },
    { label: "SQ5 3.0 TFSI", href: "/case-studies/audi-sq5-tuning/" },
  ] },
  { name: "Bentley", logo: "bentley-logo.png", href: "/tuning-part/bentley/", models: [] },
  { name: "BMW", logo: "bmw-logo-e1713257110767.png", href: "/tuning-part/bmw/", models: [
    { label: "DCT / ZF Gearbox Tune", href: "/services/xhp-gearbox-tuning/" },
    { label: "335d FXX", href: "/case-studies/bmw-335d-tuning/" },
    { label: "650i F1X", href: "/case-studies/bmw-650i-tuning/" },
    { label: "M135i & M235i F2X", href: "/case-studies/bmw-m135i-m235i-2013-2021/" },
    { label: "M140i & M240i F2X", href: "/case-studies/bmw-m140i-m240i-f2x-2013-2021/" },
    { label: "M3 F80 / M4 F32", href: "/case-studies/bmw-m3-m4-ecu-remapping/" },
    { label: "M3 / M4 G8X", href: "/case-studies/bmw-m3-g80-tuning/" },
    { label: "M5 F90", href: "/case-studies/bmw-m5-f90-m139-2019/" },
  ] },
  { name: "Bugatti", logo: "bugatti-logo.png", href: "/tuning-part/bugatti/", models: [{ label: "Veyron", href: "/case-studies/bugatti-veyron-tuning/" }] },
  { name: "Cupra", logo: "cupra-logo.jpg", href: "/tuning-part/cupra/", models: [
    { label: "DSG Gearbox Tune", href: "/case-studies/vag-dsg-s-tronic-tuning/" },
    { label: "Leon IV", href: "/case-studies/vw-golf-mk8-r-ecu-remap-and-tuning/" },
  ] },
  { name: "Ferrari", logo: "ferrari-logo.png", href: "/tuning-part/ferrari/", models: [] },
  { name: "Ford", logo: "ford-logo.png", href: "/tuning-part/ford/", models: [
    { label: "Transit (2021-On)", href: "/case-studies/ford-transit-2021-on-siemens-sid212/" },
    { label: "Ranger (2021-On)", href: "/case-studies/ford-transit-2021-on-siemens-sid212/" },
  ] },
  { name: "Lamborghini", logo: "lamborghini-logo.png", href: "/tuning-part/lamborghini/", models: [
    { label: "Lamborghini Tuning", href: "/case-studies/lamborghini-ecu-remapping/" },
    { label: "Urus Exhaust", href: "/case-studies/lamborghini-urus-quicksilver-exhaust/" },
  ] },
  { name: "Land Rover", logo: "land-rover-logo-1-e1713257782827.png", href: "/tuning-part/land-rover/", models: [
    { label: "Defender (2019-On)", href: "/case-studies/land-rover-hybrid-stage-1-tune/" },
  ] },
  { name: "McLaren", logo: "mclaren-logo.png", href: "/tuning-part/mclaren/", models: [
    { label: "570S", href: "/case-studies/mclaren-570s-tuning/" },
    { label: "675LT", href: "/case-studies/mclaren-ecu-remapping-2/" },
    { label: "720S", href: "/case-studies/mclaren-720s-tuning-and-quicksilver-exhaust/" },
  ] },
  { name: "Mercedes", logo: "mercedes-benz-logo-e1713257437848.png", href: "/tuning-part/mercedes/", models: [
    { label: "AMG GT C/S/R", href: "/case-studies/mercedes-amg-gt-2017" },
    { label: "E63 AMG", href: "/case-studies/mercedes-e63-tuning/" },
    { label: "A35, CLA35, GLA35 AMG (2018-On)", href: "/case-studies/mercedes-a35-cla35-gla35-amg-2018/" },
    { label: "A45, CLA45, GLA45 AMG (2018-On)", href: "/case-studies/mercedes-a45-cla45-gla45-amg-2018/" },
    { label: "MD1 / MG1 ECU Unlock", href: "/case-studies/mercedes-md1-mg1-ecu-unlock/" },
  ] },
  { name: "Porsche", logo: "porsche-logo.png", href: "/tuning-part/porsche/", models: [
    { label: "911 Turbo", href: "/case-studies/911-turbo/" },
    { label: "GT3 991", href: "/case-studies/porsche-gt3-991-tuning-and-exhaust/" },
  ] },
  { name: "Tesla", logo: "tesla-logo-2.png", href: "/tuning-part/tesla/", models: [
    { label: "Model 3 (2017-2024)", href: "/case-studies/tesla-model-3/" },
    { label: "Model 3 (2024-On)", href: "/case-studies/tesla-model-3-highland-lowering-springs/" },
  ] },
  { name: "Toyota", logo: "toyota-logo-e1713257400861.png", href: "/tuning-part/toyota/", models: [
    { label: "Supra", href: "/case-studies/a90-supra-tuning/" },
    { label: "GR Yaris", href: "/case-studies/toyota-yaris-gr-1-6t-2020/" },
    { label: "GR Yaris 330/370BHP", href: "/case-studies/toyota-yaris-gr-development/" },
  ] },
  { name: "VW", logo: "volkswagen-logo-e1713193518572.png", href: "/tuning-part/volkswagen/", models: [
    { label: "DSG Gearbox Tune", href: "/case-studies/vag-dsg-s-tronic-tuning/" },
    { label: "EA888.4 2.0 Engine", href: "/case-studies/vw-golf-mk8-r-ecu-remap-and-tuning/" },
    { label: "Golf Mk7 GTI", href: "/case-studies/vw-golf-mk7-gti-ecu-remapping/" },
    { label: "Golf Mk7 R", href: "/case-studies/vw-golf-mk7-remap/" },
    { label: "Golf Mk8 GTI / R", href: "/case-studies/vw-golf-mk8-r-ecu-remap-and-tuning/" },
  ] },
];
