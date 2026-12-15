/* Page content taken from janzperformance.co.uk (generated from the live pages, then lightly tidied).
   Edit the text here; the page templates in src/app read from this file. */

export type Block = { t: "h3" | "h4" | "p" | "li" | "h2"; v: string };

export type ServicePage = {
  slug: string;
  title: string;
  summary: string;
  intro: string[];
  img: string | null;
  alt: string;
  hunter: boolean;
  blocks: Block[];
  cta: { title: string; text: string } | null;
};

export type SimplePage = { title: string; intro: string[]; img: string | null; alt: string; blocks: Block[] };

export const servicesIndex = {
  "title": "Our services",
  "intro": "Everyday servicing and repairs, fleet maintenance, and performance, track and fabrication work, for all makes and models including Class 7 commercial vehicles, electric and hybrid. Everything is done properly, with clear advice and no upselling. Based in Smallfield, near Horley and Gatwick."
};

export const servicePages: ServicePage[] = [
  {
    "slug": "wheel-alignment",
    "title": "Wheel alignment",
    "summary": "Precision Hunter wheel alignment and ADAS calibration in Smallfield, Horley, near Gatwick. Protect your tyres and keep driver-assistance systems correctly aligned.",
    "intro": [
      "Poor alignment wears tyres quickly and can make a car pull, wander or feel unsettled. We use Hunter equipment to measure the geometry and set it to the manufacturer's specification, or to an agreed custom setup for modified cars."
    ],
    "img": "/img/janz/alignment-v2.webp",
    "alt": "Wheel alignment at Janz Performance",
    "hunter": true,
    "blocks": [
      {
        "t": "h3",
        "v": "Signs your alignment needs checking"
      },
      {
        "t": "p",
        "v": "It is worth getting the alignment checked if you notice:"
      },
      {
        "t": "li",
        "v": "Uneven or rapid tyre wear (especially on the inner or outer edges)"
      },
      {
        "t": "li",
        "v": "The car pulling to one side on a straight, flat road"
      },
      {
        "t": "li",
        "v": "A steering wheel that sits off-centre when driving straight"
      },
      {
        "t": "li",
        "v": "Vague, wandering or unsettled steering"
      },
      {
        "t": "li",
        "v": "After fitting new tyres, suspension work, or hitting a kerb or pothole"
      },
      {
        "t": "h3",
        "v": "Hunter alignment equipment"
      },
      {
        "t": "p",
        "v": "Our Hunter equipment measures the car's geometry accurately and produces a before-and-after report, so you can see what was out and what we changed."
      },
      {
        "t": "p",
        "v": "We work on everyday cars as well as lowered, modified and track-focused cars that need a custom setup."
      },
      {
        "t": "h3",
        "v": "ADAS calibration"
      },
      {
        "t": "p",
        "v": "Many modern vehicles use cameras, radar and other sensors for advanced driver-assistance systems such as lane-departure warning, lane-keeping assistance, adaptive cruise control and automatic emergency braking. These systems rely on accurate vehicle geometry and correctly aligned sensors."
      },
      {
        "t": "p",
        "v": "ADAS calibration may be required after wheel alignment, suspension or steering work, a windscreen replacement, changes to ride height, accident repairs or work involving a camera or radar sensor. We can check the vehicle's requirements and carry out calibration for supported systems."
      },
      {
        "t": "li",
        "v": "Camera and radar calibration for supported vehicles"
      },
      {
        "t": "li",
        "v": "Calibration following wheel alignment or suspension work"
      },
      {
        "t": "li",
        "v": "Calibration after windscreen or sensor replacement"
      },
      {
        "t": "li",
        "v": "Diagnostic checks for ADAS warning messages"
      },
      {
        "t": "li",
        "v": "Calibration reports where supported"
      },
      {
        "t": "p",
        "v": "When booking, tell us the registration, which work has been carried out and whether any driver-assistance warning is showing. We can then confirm the calibration required for your vehicle."
      },
      {
        "t": "h3",
        "v": "What's included"
      },
      {
        "t": "li",
        "v": "Full Hunter alignment check across all measurable angles"
      },
      {
        "t": "li",
        "v": "Adjustment of front and rear toe, camber and caster where adjustable"
      },
      {
        "t": "li",
        "v": "Alignment set to manufacturer or agreed custom specification"
      },
      {
        "t": "li",
        "v": "Printed before-and-after alignment report"
      },
      {
        "t": "li",
        "v": "Honest advice on anything affecting your geometry, such as worn suspension components"
      },
      {
        "t": "h3",
        "v": "Tyres and alignment go hand in hand"
      },
      {
        "t": "p",
        "v": "As a Nankang authorised dealer, we can supply and fit road, performance and track tyres. If you need tyres as well as alignment, we can fit, balance and align everything in one visit."
      },
      {
        "t": "h3",
        "v": "Why it's worth it"
      },
      {
        "t": "li",
        "v": "Helps tyres wear evenly and last longer"
      },
      {
        "t": "li",
        "v": "Improves steering feel and response"
      },
      {
        "t": "li",
        "v": "Keeps the car stable and predictable"
      },
      {
        "t": "li",
        "v": "Makes the most of a new set of tyres"
      }
    ],
    "cta": {
      "title": "Book a Hunter alignment",
      "text": "Tell us the vehicle, what you’ve noticed and whether you also need ADAS calibration following alignment, suspension or windscreen work."
    }
  },
  {
    "slug": "tyres",
    "title": "Tyres",
    "summary": "Road, performance and track tyres supplied and fitted in Smallfield, near Horley and Gatwick. Tyre fitting, balancing, puncture repair, TPMS and alignment.",
    "intro": [
      "We supply and fit tyres for daily drivers, performance cars and track cars from our Smallfield workshop. Whether you need a dependable road tyre, a performance upgrade or a road-legal semi-slick, we can help you choose the right tyre for the car and how you use it."
    ],
    "img": "/img/janz/tyre-fitting.webp",
    "alt": "Tyres at Janz Performance",
    "hunter": true,
    "blocks": [
      {
        "t": "h3",
        "v": "Tyre services"
      },
      {
        "t": "li",
        "v": "Road tyres for everyday cars, vans and business vehicles"
      },
      {
        "t": "li",
        "v": "Performance tyres for fast-road and modified cars"
      },
      {
        "t": "li",
        "v": "Track tyres and road-legal semi-slicks"
      },
      {
        "t": "li",
        "v": "Professional tyre fitting"
      },
      {
        "t": "li",
        "v": "Computerised wheel balancing"
      },
      {
        "t": "li",
        "v": "Puncture inspection and repair where safe and permitted"
      },
      {
        "t": "li",
        "v": "TPMS diagnosis, valve replacement and sensor servicing"
      },
      {
        "t": "li",
        "v": "Nankang tyres supplied by an authorised dealer"
      },
      {
        "t": "li",
        "v": "Hunter wheel alignment for even tyre wear and accurate handling"
      },
      {
        "t": "h3",
        "v": "Road, performance and track tyres"
      },
      {
        "t": "h4",
        "v": "Road tyres"
      },
      {
        "t": "p",
        "v": "A good road tyre needs to work in wet and dry conditions, stay predictable through the seasons and suit your mileage. We can recommend options to match your priorities and budget."
      },
      {
        "t": "h4",
        "v": "Performance tyres"
      },
      {
        "t": "p",
        "v": "For more powerful or modified cars, we can supply tyres with the grip, steering response and load rating the vehicle needs without losing sight of real-world road use."
      },
      {
        "t": "h4",
        "v": "Track tyres and semi-slicks"
      },
      {
        "t": "p",
        "v": "Track-focused tyres can transform consistency and feedback on circuit. We supply road-legal semi-slick and dedicated track options, and can advise on the trade-offs in wet grip, warm-up and road mileage."
      },
      {
        "t": "h3",
        "v": "Nankang authorised dealer"
      },
      {
        "t": "p",
        "v": "As an authorised Nankang dealer, we can supply the brand's road, performance and motorsport ranges. Tell us your registration or tyre size, typical use and budget and we will recommend a suitable option."
      },
      {
        "t": "h3",
        "v": "Fitting, balancing, TPMS and puncture repair"
      },
      {
        "t": "p",
        "v": "Correct fitting and balancing protect the tyre, wheel and driving experience. We also inspect punctures to see whether a safe, standards-compliant repair is possible and diagnose TPMS warnings rather than simply clearing the light."
      },
      {
        "t": "p",
        "v": "If the old tyres have worn unevenly, we can check the suspension and carry out Hunter wheel alignment in the same visit to help the replacements last as they should."
      },
      {
        "t": "h3",
        "v": "Get a tyre quote"
      },
      {
        "t": "p",
        "v": "Send us your registration or the tyre size shown on the sidewall, how you use the vehicle and whether you need one tyre or a full set. We serve drivers in Smallfield, Horley, Gatwick, Crawley and the surrounding Surrey area."
      }
    ],
    "cta": {
      "title": "Get a tyre quote",
      "text": "Send us your registration or tyre size, how you use the vehicle and how many tyres you need."
    }
  },
  {
    "slug": "car-servicing",
    "title": "Car & van servicing",
    "summary": "Manufacturer-spec interim, full and major servicing for everyday and performance cars. Honest work, no upselling, done properly.",
    "intro": [
      "Regular servicing keeps your car reliable and helps catch wear before it becomes an expensive repair. We service everyday cars, family vehicles and performance cars to the correct schedule, using good-quality parts and fluids. We won't add work you don't need."
    ],
    "img": "/img/janz/servicing.webp",
    "alt": "Car servicing at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "What's included in your service"
      },
      {
        "t": "p",
        "v": "The work depends on the car, its mileage and its service schedule. It may include:"
      },
      {
        "t": "li",
        "v": "Engine oil and premium oil filter replacement"
      },
      {
        "t": "li",
        "v": "Air filter replacement"
      },
      {
        "t": "li",
        "v": "Pollen/cabin filter replacement"
      },
      {
        "t": "li",
        "v": "Spark plug replacement where due"
      },
      {
        "t": "li",
        "v": "Brake, suspension and steering checks"
      },
      {
        "t": "li",
        "v": "Battery health test"
      },
      {
        "t": "li",
        "v": "Fluid level checks and top-ups"
      },
      {
        "t": "li",
        "v": "Diagnostic fault scan"
      },
      {
        "t": "li",
        "v": "Full vehicle health inspection"
      },
      {
        "t": "h3",
        "v": "A clear, written health report"
      },
      {
        "t": "p",
        "v": "Every service includes a vehicle health check. We explain what we find and split it into four useful groups:"
      },
      {
        "t": "li",
        "v": "What's in good, healthy condition"
      },
      {
        "t": "li",
        "v": "What's wearing and worth keeping an eye on"
      },
      {
        "t": "li",
        "v": "What will need attention soon"
      },
      {
        "t": "li",
        "v": "What needs doing now for safety or reliability"
      },
      {
        "t": "p",
        "v": "This lets you plan ahead. We will always speak to you before carrying out extra work."
      },
      {
        "t": "h3",
        "v": "Interim, full and major servicing"
      },
      {
        "t": "p",
        "v": "The right service depends on mileage, use and the manufacturer's schedule:"
      },
      {
        "t": "h4",
        "v": "Interim service"
      },
      {
        "t": "p",
        "v": "Useful between annual services for cars covering high mileage, usually at six months or 6,000 miles."
      },
      {
        "t": "h4",
        "v": "Full service"
      },
      {
        "t": "p",
        "v": "The usual annual service, covering the car's essential maintenance items."
      },
      {
        "t": "h4",
        "v": "Major service"
      },
      {
        "t": "p",
        "v": "A more involved service for the larger replacement items due at set mileage or age intervals."
      },
      {
        "t": "p",
        "v": "If you are unsure, tell us the registration and mileage and we can check what is due."
      },
      {
        "t": "h3",
        "v": "Performance and specialist cars"
      },
      {
        "t": "p",
        "v": "We are used to performance engines, upgraded components and specialist service requirements. That includes choosing the right oils, following the correct torque settings and checking the details that matter on modified cars."
      }
    ],
    "cta": {
      "title": "Get a service quote",
      "text": "Send us the registration and mileage and we’ll confirm the service your car needs."
    }
  },
  {
    "slug": "mechanical-repairs",
    "title": "Mechanical repairs",
    "summary": "Mechanical repairs and fault finding for brakes, clutches, suspension, engines and electrical problems on all makes and models.",
    "intro": [
      "We repair mechanical and electrical faults on all makes and models, from worn brakes and clutches to cooling problems and warning lights. We start by finding the cause, then explain the repair and cost before getting on with it."
    ],
    "img": "/img/janz/mazda-rx7-engine-bay.webp",
    "alt": "Mechanical repairs at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "Repairs we carry out"
      },
      {
        "t": "p",
        "v": "Some of the jobs we regularly take on include:"
      },
      {
        "t": "li",
        "v": "Brakes — pads, discs, calipers and brake fluid"
      },
      {
        "t": "li",
        "v": "Clutches, gearboxes and drivetrain"
      },
      {
        "t": "li",
        "v": "Suspension, steering and wheel bearings"
      },
      {
        "t": "li",
        "v": "Cooling system, water pumps and radiators"
      },
      {
        "t": "li",
        "v": "Engine repairs, timing belts and chains"
      },
      {
        "t": "li",
        "v": "Exhausts, sensors and emissions faults"
      },
      {
        "t": "li",
        "v": "Batteries, alternators and electrical faults"
      },
      {
        "t": "li",
        "v": "Warning lights and intermittent issues"
      },
      {
        "t": "h3",
        "v": "Accurate diagnostics first"
      },
      {
        "t": "p",
        "v": "A fault code is a starting point, not always the answer. We use dealer-level diagnostic equipment to read codes and live data, then test the car to confirm what is actually wrong."
      },
      {
        "t": "p",
        "v": "It avoids replacing parts on a hunch and gives us a sound basis for the repair."
      },
      {
        "t": "h3",
        "v": "All makes and models"
      },
      {
        "t": "p",
        "v": "We work on everyday hatchbacks and family cars as well as performance and modified vehicles. Non-standard parts are not a problem; we take the car's full setup into account when diagnosing it."
      },
      {
        "t": "h3",
        "v": "Before we start"
      },
      {
        "t": "li",
        "v": "A clear explanation of the fault"
      },
      {
        "t": "li",
        "v": "A quote before work starts"
      },
      {
        "t": "li",
        "v": "A call first if we find anything else"
      },
      {
        "t": "li",
        "v": "A choice of parts where there is a sensible option"
      }
    ],
    "cta": {
      "title": "Get your vehicle repaired",
      "text": "Describe the problem and when it happens and we’ll get back to you about inspection and repair."
    }
  },
  {
    "slug": "vehicle-diagnostics",
    "title": "Diagnostics & electrical fault finding",
    "summary": "Car diagnostics and fault finding in Smallfield, near Horley and Gatwick. High-end Autel scanning for warning lights, electrical, DPF and AdBlue faults.",
    "intro": [
      "Modern vehicles need more than a basic code reader. Our high-end Autel diagnostic system gives us broad access to vehicle modules, fault codes and live data, helping us investigate warning lights, poor running and electrical faults accurately before recommending a repair."
    ],
    "img": "/img/janz/vw-golf-diagnostics.webp",
    "alt": "Car diagnostics & fault finding at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "Professional Autel diagnostics"
      },
      {
        "t": "p",
        "v": "The Autel system can communicate with a wide range of makes and vehicle systems. Depending on the vehicle, that includes engine, transmission, ABS, airbag, steering, body-control and other electronic modules."
      },
      {
        "t": "li",
        "v": "Full-system fault-code scans"
      },
      {
        "t": "li",
        "v": "Live-data monitoring and comparison"
      },
      {
        "t": "li",
        "v": "Warning-light and intermittent-fault investigation"
      },
      {
        "t": "li",
        "v": "Component actuation and functional tests where supported"
      },
      {
        "t": "li",
        "v": "Service functions, resets and calibrations where supported"
      },
      {
        "t": "li",
        "v": "Pre-repair and post-repair diagnostic reports"
      },
      {
        "t": "h3",
        "v": "A fault code is the start"
      },
      {
        "t": "p",
        "v": "A stored code identifies the system that noticed a problem; it does not always identify the failed part. We combine scan results with live data, inspection and testing to narrow down the cause and avoid replacing parts on a guess."
      },
      {
        "t": "h3",
        "v": "Diagnostics and fault finding near Horley & Gatwick"
      },
      {
        "t": "li",
        "v": "Engine-management lights and poor running"
      },
      {
        "t": "li",
        "v": "ABS, traction-control and airbag warnings"
      },
      {
        "t": "li",
        "v": "Starting, charging and battery-related faults"
      },
      {
        "t": "li",
        "v": "DPF faults, regeneration problems and emissions issues"
      },
      {
        "t": "li",
        "v": "AdBlue warnings, countdowns and system faults"
      },
      {
        "t": "li",
        "v": "Car electrical faults and intermittent warnings"
      },
      {
        "t": "li",
        "v": "Post-repair resets and system calibrations"
      },
      {
        "t": "h3",
        "v": "What to tell us"
      },
      {
        "t": "p",
        "v": "When booking, describe the warning or symptom, when it happens and any recent repairs or battery problems. Photos of dashboard messages and details of previous fault codes can help us begin in the right place."
      }
    ],
    "cta": {
      "title": "Book a diagnostic check",
      "text": "Tell us the warning, symptoms and when the fault occurs so we can plan the right diagnostic checks."
    }
  },
  {
    "slug": "mot",
    "title": "MOTs",
    "summary": "MOT tests in Smallfield, near Horley and Gatwick, with honest advice, no scaremongering, and any repairs and retests handled under one roof.",
    "intro": [
      "Cars over three years old normally need an MOT each year. We arrange the test, explain any failures or advisories and, if you want us to, carry out the repairs and retest without sending you elsewhere."
    ],
    "img": "/img/janz/toyota-aygo-ramp.webp",
    "alt": "MOTs at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "What's checked in an MOT"
      },
      {
        "t": "p",
        "v": "The MOT covers the key safety and emissions items on your car, including:"
      },
      {
        "t": "li",
        "v": "Brakes, tyres and wheels"
      },
      {
        "t": "li",
        "v": "Steering and suspension"
      },
      {
        "t": "li",
        "v": "Lights, wipers and visibility"
      },
      {
        "t": "li",
        "v": "Seatbelts and body condition"
      },
      {
        "t": "li",
        "v": "Exhaust and emissions"
      },
      {
        "t": "h3",
        "v": "Understanding the result"
      },
      {
        "t": "p",
        "v": "If the car fails or comes back with advisories, we will explain which items need doing now and which can wait. You will get a price before we carry out any repair."
      },
      {
        "t": "p",
        "v": "An MOT and service can be booked together if both are due."
      },
      {
        "t": "h3",
        "v": "Due soon?"
      },
      {
        "t": "p",
        "v": "You can have the test done up to a month, minus one day, before the current MOT expires and keep the same renewal date. If you are unsure when it is due, we can check."
      }
    ],
    "cta": {
      "title": "Book your MOT",
      "text": "Send us the vehicle details and preferred timing and we’ll confirm availability."
    }
  },
  {
    "slug": "air-conditioning",
    "title": "Air conditioning",
    "summary": "Car air conditioning service, regas and repair in Smallfield, near Horley and Gatwick. Cold air restored, leaks found and fixed properly.",
    "intro": [
      "If the air con is slow to cool, no longer blows cold or smells musty, it needs checking. We test, regas and repair systems on all makes and models, using the correct refrigerant for the car."
    ],
    "img": "/img/janz/air-conditioning-regas.jpg",
    "alt": "Air conditioning at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "Air conditioning services"
      },
      {
        "t": "li",
        "v": "Full air conditioning performance check"
      },
      {
        "t": "li",
        "v": "Regas with the correct refrigerant for your vehicle"
      },
      {
        "t": "li",
        "v": "Leak detection and repair"
      },
      {
        "t": "li",
        "v": "Compressor, condenser and pipework repairs"
      },
      {
        "t": "li",
        "v": "Antibacterial clean to remove smells and bacteria"
      },
      {
        "t": "h3",
        "v": "Why air con needs attention"
      },
      {
        "t": "li",
        "v": "Reliable cooling in warm weather"
      },
      {
        "t": "li",
        "v": "Faster demisting in winter, as air con dries the air"
      },
      {
        "t": "li",
        "v": "Less strain on the compressor"
      },
      {
        "t": "li",
        "v": "Cleaner air and fewer unwanted smells"
      },
      {
        "t": "p",
        "v": "Low refrigerant makes the compressor work harder and can eventually damage it. If a regas does not hold, we will look for the leak rather than repeatedly topping it up."
      },
      {
        "t": "h3",
        "v": "What to tell us"
      },
      {
        "t": "p",
        "v": "Let us know the registration and what the system is doing. If you know whether the car uses R134a or R1234yf refrigerant, include that too; if not, we can check."
      }
    ],
    "cta": {
      "title": "Book an air-con check",
      "text": "Tell us the registration and what the system is doing and we’ll confirm the right next step."
    }
  },
  {
    "slug": "performance-track-preparation",
    "title": "Performance & track preparation",
    "summary": "Performance upgrades, race and track preparation from a specialist workshop in Surrey. Upgrades, setup and support for fast road and track cars.",
    "intro": [
      "We build and maintain fast-road and track cars, from a first set of brake and suspension upgrades to a complete track setup. The parts need to suit the car, the driver and how it will actually be used, so that is where we start."
    ],
    "img": "/img/janz/bmw-m2-track-day.webp",
    "alt": "Performance & track preparation at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "Performance upgrades"
      },
      {
        "t": "p",
        "v": "We can help choose, supply and fit:"
      },
      {
        "t": "li",
        "v": "Exhaust systems, including custom-fabricated stainless setups"
      },
      {
        "t": "li",
        "v": "Intake, intercooler and cooling upgrades"
      },
      {
        "t": "li",
        "v": "Suspension: coilovers, springs, dampers, bushes and anti-roll bars"
      },
      {
        "t": "li",
        "v": "Brake upgrades: pads, discs, lines and fluid"
      },
      {
        "t": "li",
        "v": "Custom geometry and alignment setups on our Hunter equipment"
      },
      {
        "t": "h3",
        "v": "Race and track preparation"
      },
      {
        "t": "p",
        "v": "Track use puts much more heat and load into the car than road driving. Preparation can include:"
      },
      {
        "t": "li",
        "v": "Pre-track inspections and preparation"
      },
      {
        "t": "li",
        "v": "Track-focused brake, tyre and fluid packages"
      },
      {
        "t": "li",
        "v": "Suspension setup and geometry for circuit use"
      },
      {
        "t": "li",
        "v": "Post-track checks, servicing and repairs"
      },
      {
        "t": "h3",
        "v": "Setup makes the difference"
      },
      {
        "t": "p",
        "v": "Good parts can still make a car worse if they are badly matched or set up. We use our Hunter alignment equipment and geometry experience to make the suspension, tyres and intended use work together."
      },
      {
        "t": "p",
        "v": "Tell us what the car is, what has already been changed and what you want it to do better. We can then suggest a sensible next step rather than a list of parts."
      }
    ],
    "cta": {
      "title": "Plan your next upgrade",
      "text": "Tell us about the car, its current setup and what you want it to do better."
    }
  },
  {
    "slug": "fabrication-welding",
    "title": "Fabrication & welding",
    "summary": "Custom fabrication and specialist welding with dedicated capacity each week. Aluminium, titanium, stainless, cast iron and steel work undertaken.",
    "intro": [
      "With dedicated fabrication capacity in the workshop each week, we are taking bookings for custom and specialist work. If the part is unavailable, unsuitable or simply does not exist, we can make it: from exhausts and pipework to brackets, mounts and repair sections."
    ],
    "img": "/img/janz/tig-welding.webp",
    "alt": "Fabrication & welding at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "What we fabricate"
      },
      {
        "t": "li",
        "v": "Custom exhaust systems, downpipes and de-cat/sports sections"
      },
      {
        "t": "li",
        "v": "Intercooler and induction pipework"
      },
      {
        "t": "li",
        "v": "Brackets, mounts and repair sections"
      },
      {
        "t": "li",
        "v": "One-off parts for restorations and race builds"
      },
      {
        "t": "h3",
        "v": "Specialist welding"
      },
      {
        "t": "p",
        "v": "We can weld:"
      },
      {
        "t": "li",
        "v": "Aluminium"
      },
      {
        "t": "li",
        "v": "Titanium"
      },
      {
        "t": "li",
        "v": "Stainless steel"
      },
      {
        "t": "li",
        "v": "Cast iron"
      },
      {
        "t": "li",
        "v": "Mild steel"
      },
      {
        "t": "p",
        "v": "Jobs range from cracked castings and corroded repair sections to complete stainless or titanium exhaust systems. We will need to see the part before confirming whether a repair is practical."
      },
      {
        "t": "h3",
        "v": "Before bringing a job in"
      },
      {
        "t": "p",
        "v": "Send a few clear photos, the material if you know it, and the dimensions or vehicle details. That usually gives us enough information to discuss the job before you bring it over."
      }
    ],
    "cta": {
      "title": "Send us photos of your job",
      "text": "WhatsApp clear photos or videos of the job, then use the form to add the material, dimensions and vehicle details."
    }
  },
  {
    "slug": "restoration",
    "title": "Mechanical & component restoration",
    "summary": "Mechanical and component restoration in Surrey, including engine bays, subframes, suspension parts, vapour blasting and ultrasonic cleaning.",
    "intro": [
      "We focus on manageable mechanical and component restoration work for classic, modern-classic and specialist cars. From engine bays and subframes to individual engine and suspension parts, we can clean, restore, repair or reproduce components that are difficult to replace."
    ],
    "img": "/img/janz/restoration.webp",
    "alt": "Mechanical & component restoration at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "Mechanical and component restoration"
      },
      {
        "t": "li",
        "v": "Engine bay and mechanical restoration"
      },
      {
        "t": "li",
        "v": "Suspension components and assemblies"
      },
      {
        "t": "li",
        "v": "Subframes and associated parts"
      },
      {
        "t": "li",
        "v": "Engine parts and individual components"
      },
      {
        "t": "li",
        "v": "Vapour blasting and ultrasonic cleaning"
      },
      {
        "t": "li",
        "v": "Fabrication or repair of unavailable components"
      },
      {
        "t": "li",
        "v": "Sympathetic upgrades where originality allows"
      },
      {
        "t": "h3",
        "v": "Vapour blasting"
      },
      {
        "t": "p",
        "v": "Vapour blasting mixes fine media with water to clean alloy and other metal parts without an aggressive dry-blasted finish. It works well on engine casings, carburettors, covers and castings."
      },
      {
        "t": "h3",
        "v": "Ultrasonic cleaning"
      },
      {
        "t": "p",
        "v": "Ultrasonic cleaning removes dirt from small parts and internal passages that cannot be reached with a brush. It is useful for carburettors, injectors and other small assemblies."
      },
      {
        "t": "h3",
        "v": "Discuss your component"
      },
      {
        "t": "p",
        "v": "Send clear photos of the component, its location on the vehicle and any visible damage or corrosion. Tell us how original you want to keep it and the standard you are aiming for, plus any history of previous repairs. We can then confirm whether the work is suitable before you bring it in."
      }
    ],
    "cta": {
      "title": "Discuss your component restoration",
      "text": "Send photos and tell us about the component, its condition and the result you want to achieve."
    }
  },
  {
    "slug": "vehicle-recovery",
    "title": "Vehicle recovery & delivery",
    "summary": "Reliable vehicle recovery, collection and delivery across Surrey and the South East — for breakdowns, non-runners, projects and track cars.",
    "intro": [
      "We collect and deliver broken-down cars, non-running projects, recent purchases and track cars. Vehicles are loaded and secured by the same people who work on them in the workshop, including lowered and modified cars."
    ],
    "img": "/img/janz/transport.webp",
    "alt": "Vehicle recovery & delivery at Janz Performance",
    "hunter": false,
    "blocks": [
      {
        "t": "h3",
        "v": "When you might need us"
      },
      {
        "t": "li",
        "v": "Breakdowns and non-runners brought to the workshop"
      },
      {
        "t": "li",
        "v": "Collection and delivery for servicing, repairs or restoration work"
      },
      {
        "t": "li",
        "v": "Newly purchased cars and project vehicles"
      },
      {
        "t": "li",
        "v": "Track cars moved to and from circuits"
      },
      {
        "t": "h3",
        "v": "Collection and delivery"
      },
      {
        "t": "p",
        "v": "If the car is coming to us for servicing, repair or restoration, collection and return can often be arranged as part of the job."
      },
      {
        "t": "p",
        "v": "We cover Horley, Gatwick, Crawley, Redhill, Reigate and East Grinstead, with longer trips by arrangement. Send us the collection and delivery postcodes, the type of car and whether it rolls, steers and brakes."
      }
    ],
    "cta": {
      "title": "Get a collection quote",
      "text": "Send the collection and destination postcodes, vehicle details and whether it rolls, steers and brakes."
    }
  }
];

export const gallery = {
  "intro": "A look inside the Janz Performance workshop in Smallfield — recent servicing, wheel alignment, custom exhaust fabrication and performance work, plus some of the cars we've had the pleasure of working on.",
  "images": [
    {
      "src": "/img/janz/engine-bay-blue.webp",
      "alt": "Car engine bay resprayed in blue during restoration work"
    },
    {
      "src": "/img/janz/exhaust-close-up.webp",
      "alt": "TIG-welded stainless steel exhaust downpipe close-up"
    },
    {
      "src": "/img/janz/bmw-nurburgring.webp",
      "alt": "White BMW M3 on track at the Nürburgring"
    },
    {
      "src": "/img/janz/bmw-wheel-alignment-ramp.webp",
      "alt": "White BMW M4 on the Hunter wheel alignment ramp at Janz Performance"
    },
    {
      "src": "/img/janz/bmw-ramp-top.webp",
      "alt": "White BMW seen from above on a workshop ramp"
    },
    {
      "src": "/img/janz/exhaust-1.webp",
      "alt": "Custom TIG-welded exhaust downpipe"
    },
    {
      "src": "/img/janz/exhaust-2.webp",
      "alt": "Custom stainless exhaust bend with TIG welds"
    },
    {
      "src": "/img/janz/exhausts.webp",
      "alt": "Custom exhaust sections fabricated in the workshop"
    },
    {
      "src": "/img/janz/ferrari-service-car-lift.webp",
      "alt": "Grey Ferrari F12 on the car lift for servicing, front view"
    },
    {
      "src": "/img/janz/mazda-rx8-black.webp",
      "alt": "Black Mazda RX-8 with bronze alloy wheels"
    },
    {
      "src": "/img/janz/tig-welding.webp",
      "alt": "TIG welding a custom exhaust in the fabrication bay"
    },
    {
      "src": "/img/janz/cars-outside-workshop.webp",
      "alt": "Sports cars outside the Janz Performance workshop in Smallfield"
    },
    {
      "src": "/img/janz/mazda-rx7s-outside.webp",
      "alt": "Mazda RX-7s parked outside the workshop"
    },
    {
      "src": "/img/janz/bmw-m2-track-day.webp",
      "alt": "Blue BMW M2 in the pit garage at a track day"
    },
    {
      "src": "/img/janz/bmw-m3-scenic.webp",
      "alt": "BMW M3 parked overlooking woodland"
    },
    {
      "src": "/img/janz/tyre-fitting.webp",
      "alt": "Alloy wheel on the tyre fitting machine"
    },
    {
      "src": "/img/janz/suspension-work.webp",
      "alt": "Car on the alignment ramp with a wheel removed for suspension work"
    },
    {
      "src": "/img/janz/vw-golf-diagnostics.webp",
      "alt": "Volkswagen Golf in for diagnostics with the bonnet up"
    },
    {
      "src": "/img/janz/supercar-lineup.webp",
      "alt": "Ferrari and supercar line-up outside the workshop"
    },
    {
      "src": "/img/janz/bmw-m2-workshop.webp",
      "alt": "Blue BMW M2 in the Janz Performance workshop"
    },
    {
      "src": "/img/janz/blue-coupe-bbs.webp",
      "alt": "Dark blue sports coupe with BBS alloy wheels"
    },
    {
      "src": "/img/janz/renault-5-turbo.webp",
      "alt": "Classic Renault 5 Turbo in for specialist work"
    },
    {
      "src": "/img/janz/engine-rebuild.webp",
      "alt": "Engine bay stripped down for an engine rebuild"
    },
    {
      "src": "/img/janz/underside-exhaust.webp",
      "alt": "Underside view of a custom exhaust system on the lift"
    },
    {
      "src": "/img/janz/bmw-quad-exhaust.webp",
      "alt": "BMW M quad-exit exhaust seen from below"
    },
    {
      "src": "/img/janz/welded-exhaust-tube.webp",
      "alt": "Hand-welded exhaust tubing"
    },
    {
      "src": "/img/janz/alloy-casting.webp",
      "alt": "Machined alloy engine component close-up"
    },
    {
      "src": "/img/janz/recovery-van-ramp.webp",
      "alt": "Recovery truck on the ramp inside the workshop"
    },
    {
      "src": "/img/janz/mazda-rx7-engine-bay.webp",
      "alt": "Turbocharged Mazda RX-7 engine bay with front-mount intercooler"
    },
    {
      "src": "/img/janz/mazda-rx7-pair.webp",
      "alt": "Grey and blue Mazda RX-7s outside the workshop"
    },
    {
      "src": "/img/janz/toyota-aygo-ramp.webp",
      "alt": "Red Toyota Aygo on the lift for servicing"
    }
  ]
};

export const aboutPage: SimplePage = {
  "title": "Get to know us",
  "intro": [
    "Janz Performance is an independent workshop in Smallfield, near Horley and Gatwick. We service, repair and diagnose everyday cars, local business fleets, modified cars and track builds. You can bring us a daily driver for its annual service, a working vehicle that needs dependable fleet support or something more involved that needs tyres, alignment, fabrication or performance work."
  ],
  "img": "/img/janz/about.webp",
  "alt": "Janz Performance workshop",
  "blocks": [
    {
      "t": "h3",
      "v": "About me"
    },
    {"t": "p", "v": "My passion for cars and motorcycles started at a very young age. I was always interested in understanding how things worked, taking things apart and finding ways of making them perform better. At 16, that interest turned into modifying and tuning mopeds, before moving onto a 600cc motorcycle at 17. When I bought my first car, a Honda Civic, leaving it standard didn’t last very long — one of my first major projects was carrying out a B16 engine conversion."},
    {"t": "p", "v": "I went on to study Motor Vehicle Engineering to Level 3 at college before working professionally in the motor trade for several years, building experience in servicing, repairs, diagnostics and more involved mechanical work."},
    {"t": "p", "v": "Motorsport has always been a big part of my life too. I’ve raced 600cc motorcycles and competed in motocross, experiences which gave me an even greater appreciation for vehicle preparation, reliability and getting the most from a machine."},
    {"t": "p", "v": "My attention eventually moved onto performance cars, particularly Mazda RX-7s. Years of owning, modifying and taking RX-7s on track helped me build a strong knowledge of performance engines, suspension, braking and vehicle setup."},
    {"t": "p", "v": "More recently, BMWs have become a major focus — along with a fairly serious obsession with the Nürburgring. Developing my own track car and continually experimenting with alignment, suspension, tyres, brakes and setup has given me valuable real-world experience of how relatively small changes can completely transform the way a car behaves."},
    {"t": "p", "v": "That same mindset is behind Janz Performance today."},
    {"t": "p", "v": "Whether I’m carrying out routine maintenance, diagnosing a difficult fault, setting up suspension and wheel alignment or working on a dedicated performance car, I approach every job with the same objective: understand the vehicle, do the job properly and achieve the best possible result."},
    {"t": "p", "v": "Cars aren’t simply my job — they’re something I’ve spent most of my life learning about, working on and enjoying."},
    {
      "t": "h3",
      "v": "How we work"
    },
    {
      "t": "p",
      "v": "We start by listening to what the car is doing and how you use it. Once we've checked it over, we'll explain what we found, what needs attention now and what can wait. You will get a price before we begin, and if anything changes while the car is with us, we'll call before carrying out extra work."
    },
    {
      "t": "h3",
      "v": "Everyday and specialist work"
    },
    {
      "t": "p",
      "v": "The workshop is set up for routine maintenance, local fleet work and more specialist jobs. That means we can keep company cars and light commercial vehicles working, diagnose a difficult fault with our Autel system, make a one-off part or prepare a modified car for road or track use. Keeping that work together matters. An upgrade still needs to be reliable, and a working vehicle still benefits from accurate diagnosis and careful setup."
    },
    {
      "t": "h3",
      "v": "What we do"
    },
    {
      "t": "li",
      "v": "Hunter wheel alignment and custom geometry setups"
    },
    {
      "t": "li",
      "v": "Interim, full and major servicing to manufacturer specification"
    },
    {
      "t": "li",
      "v": "Fleet servicing and repairs for company cars and light commercial vehicles"
    },
    {
      "t": "li",
      "v": "Road, performance and track tyres, fitting, balancing and TPMS"
    },
    {
      "t": "li",
      "v": "Mechanical repairs, Autel diagnostics and air conditioning"
    },
    {
      "t": "li",
      "v": "Performance upgrades and track preparation"
    },
    {
      "t": "li",
      "v": "Fabrication and specialist welding, with dedicated capacity each week"
    },
    {
      "t": "li",
      "v": "Mechanical and component restoration, plus vehicle recovery"
    }
  ]
};

export const privacyPage: SimplePage = {
  "title": "Privacy notice",
  "intro": [
    "Last updated: 3 September 2026",
    "Janz Performance is responsible for the personal information collected through this website. If you have a question about your information, email janzperformance@hotmail.com."
  ],
  "img": null,
  "alt": "",
  "blocks": [
    {
      "t": "h2",
      "v": "Information we collect"
    },
    {
      "t": "p",
      "v": "When you use our booking form, we collect your name, email address, phone number, the type of work you are enquiring about and any details you add to your message. We also receive information you choose to give us by phone or email."
    },
    {
      "t": "h2",
      "v": "How we use it"
    },
    {
      "t": "p",
      "v": "We use this information to respond to your enquiry, provide a quote, arrange work and keep in touch about that work. Our lawful basis is taking steps at your request before entering into a contract, or our legitimate interest in answering enquiries and running the workshop. We do not use booking enquiries for unrelated marketing."
    },
    {
      "t": "h2",
      "v": "Who processes your information"
    },
    {
      "t": "p",
      "v": "The booking form is handled by Web3Forms, which forwards the submission to our email inbox. Web3Forms operates infrastructure in the United States and may retain server logs for a limited period. Our email provider also stores the messages we receive. We do not sell your personal information."
    },
    {
      "t": "p",
      "v": "The online MOT and service booking tool is provided by BookMyGarage, operated by The Motorists' Organisation Ltd. Information entered into that tool, including contact and vehicle details, is submitted directly to BookMyGarage and handled under its privacy policy."
    },
    {
      "t": "h2",
      "v": "How long we keep it"
    },
    {
      "t": "p",
      "v": "Enquiries that do not lead to work are normally deleted within 24 months. If you become a customer, some information may be kept longer where it forms part of our service, accounting or legal records."
    },
    {
      "t": "h2",
      "v": "Embedded and external services"
    },
    {
      "t": "p",
      "v": "The contact page includes an embedded Google Map. Google may receive technical information such as your IP address when the map loads. Its handling of that information is covered by Google's own privacy terms."
    },
    {
      "t": "p",
      "v": "The homepage includes an embedded BookMyGarage booking tool. BookMyGarage may receive technical information such as your IP address when the tool loads, in addition to any information you choose to enter."
    },
    {
      "t": "h2",
      "v": "Your rights"
    },
    {
      "t": "p",
      "v": "You can ask for a copy of your personal information, ask us to correct or delete it, or object to or restrict how it is used. These rights can depend on the circumstances. Contact us using the email address above. If you are unhappy with how we handle your information, you can also complain to the Information Commissioner's Office."
    }
  ]
};

export const contactPage: SimplePage = {
  "title": "Contact Janz Performance",
  "intro": [
    "You can find us at Unit 3, Burstow Lodge Business Centre, Rookery Lane, Smallfield, RH6 9BD."
  ],
  "img": "/img/janz/contact.webp",
  "alt": "Janz Performance workshop",
  "blocks": [
    {
      "t": "h2",
      "v": "Call or connect with us"
    }
  ]
};
