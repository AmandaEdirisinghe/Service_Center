export interface ServiceItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  category: "mechanical" | "diagnostics" | "bodywork" | "detailing" | "lubrication" | "recovery";
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  startingPriceLkr: number;
  duration: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "mechanical",
    code: "01",
    slug: "mechanical-engineering",
    title: "Mechanical Repairs & Overhauls",
    category: "mechanical",
    categoryLabel: "Powertrain & Chassis",
    shortDesc:
      "Factory-spec engine servicing, precision brake rebuilds, adaptive air suspension, and transmission calibration using genuine OEM parts.",
    fullDesc:
      "Every mechanical bay at Kronos Autohaus operates to strict European factory torque and calibration tolerances. From routine multi-point servicing to complex twin-turbo, DSG/PDK, and air-suspension overhauls, our master technicians document every stage with digital photo reports sent straight to your WhatsApp.",
    image: "/images/mechanical-bay.jpg",
    startingPriceLkr: 38500,
    duration: "3 – 8 hrs",
    highlights: [
      "Engine timing, turbocharger & cooling rebuilds",
      "Carbon-ceramic & performance brake calibration",
      "Air-matic & adaptive damper diagnostics",
      "Digital inspection photo log via WhatsApp",
    ],
    featured: true,
  },
  {
    id: "diagnostics",
    code: "02",
    slug: "advanced-diagnostics",
    title: "EV, Hybrid & Dealer Diagnostics",
    category: "diagnostics",
    categoryLabel: "Electronic Systems Lab",
    shortDesc:
      "Dealer-level ECU telemetry, high-voltage EV battery cell balancing, hybrid inverter analytics, and ADAS radar calibration without guesswork.",
    fullDesc:
      "Modern grand tourers, hybrids, and electric vehicles demand surgical electronic intelligence. Our shielded diagnostics bay houses manufacturer-grade scanners and oscilloscope suites to isolate intermittent faults, verify battery state-of-health, and recalibrate matrix lighting and driver-assistance sensors.",
    image: "/images/diagnostics-lab.jpg",
    startingPriceLkr: 16500,
    duration: "60 – 120 mins",
    highlights: [
      "High-voltage EV battery cell health certification",
      "Hybrid inverter, cooling loop & regen testing",
      "ADAS camera, radar & matrix headlight alignment",
      "ECU coding, software updates & fault clearance",
    ],
    featured: true,
  },
  {
    id: "bodywork",
    code: "03",
    slug: "bodywork-paint-restoration",
    title: "Bodywork & Paint Restoration",
    category: "bodywork",
    categoryLabel: "Downdraft Paint Studio",
    shortDesc:
      "Spectrophotometer color matching, aluminum panel shaping, and dust-free baked booth refinishing that restores factory mirror clarity.",
    fullDesc:
      "Inside our pressurized downdraft paint chamber, collision repairs and cosmetic touch-ups disappear without a trace. We utilize European low-VOC clear coats, infrared curing arches, and computerized spectrophotometer paint matching tuned precisely to your vehicle's aged finish.",
    image: "/images/bodywork-paint.jpg",
    startingPriceLkr: 45000,
    duration: "2 – 5 days",
    highlights: [
      "Computerized spectrophotometer color matching",
      "Aluminum & carbon-composite panel restoration",
      "Insurance claim estimation & seamless coordination",
      "Dust-free downdraft oven baking & wet-sand finish",
    ],
    featured: true,
  },
  {
    id: "detailing",
    code: "04",
    slug: "detailing-ceramic-coating",
    title: "Paint Correction & Ceramic Shield",
    category: "detailing",
    categoryLabel: "Bespoke Detailing Studio",
    shortDesc:
      "Multi-stage swirl elimination, 9H graphene ceramic armor, self-healing PPF wraps, and deep leather sanctum rejuvenation.",
    fullDesc:
      "Engineered for Colombo's coastal humidity, UV glare, and monsoon roads. Our detailing artisans perform ultrasonic paint depth mapping before multi-stage machine polishing, then lock in deep obsidian gloss under multi-layer ceramic or invisible self-healing paint protection film.",
    image: "/images/detailing-studio.jpg",
    startingPriceLkr: 32000,
    duration: "1 – 3 days",
    highlights: [
      "Multi-stage swirl & orange-peel correction",
      "5-year 9H graphene & ceramic coating systems",
      "Optical-grade PPF stone-chip protection",
      "Steam sterilization & matte leather conditioning",
    ],
    featured: true,
  },
  {
    id: "lubrication",
    code: "05",
    slug: "precision-lubrication",
    title: "Premium Lubrication & Fluid Care",
    category: "lubrication",
    categoryLabel: "Vital Fluids Program",
    shortDesc:
      "Full-synthetic European-spec motor oils, dual-clutch transmission flushes, differential fluids, and thermal coolant exchanges.",
    fullDesc:
      "Heat and stop-start traffic accelerate fluid shear. We stock factory-approved synthetic oils (0W-20 through 10W-60), genuine pleated filters, and pressurized flush machines for automatic/dual-clutch gearboxes, brake circuits, and EV thermal coolant loops.",
    image: "/images/hero-car.jpg",
    startingPriceLkr: 24500,
    duration: "90 – 150 mins",
    highlights: [
      "Full-synthetic OEM-spec engine oil & filter change",
      "Pressurized gearbox & torque-converter flush",
      "DOT 4 / DOT 5.1 brake fluid moisture purge",
      "Differential, transfer-case & coolant renewal",
    ],
  },
  {
    id: "recovery",
    code: "06",
    slug: "emergency-recovery",
    title: "24/7 Flatbed Recovery & Concierge",
    category: "recovery",
    categoryLabel: "Rapid Response Fleet",
    shortDesc:
      "Low-clearance hydraulic flatbed transport engineered for supercars, lowered coupes, luxury SUVs, and EVs anywhere in Sri Lanka.",
    fullDesc:
      "Stranded in the rain or need zero-mileage transport between residences? Our soft-strap hydraulic flatbed trucks handle low front splitters and AWD/EV drivetrains without undercarriage contact. Message us on WhatsApp with your live pin for immediate dispatch.",
    image: "/images/recovery-tow.jpg",
    startingPriceLkr: 15000,
    duration: "30 – 45 min ETA",
    highlights: [
      "Zero-angle hydraulic loading for low exotics",
      "Wheel-lift-free soft-strap EV safe securing",
      "Colombo metro rapid dispatch within 45 mins",
      "Insured door-to-door enclosed transport option",
    ],
  },
];

export const DIAGNOSTIC_MODULES = [
  {
    id: "ev-hv",
    code: "SYS-EV01",
    tab: "EV High-Voltage",
    title: "Electric Vehicle Battery & Drivetrain Audit",
    description:
      "Deep cell-level voltage delta profiling, thermal cooling circuit verification, onboard charger health checks, and isolation resistance testing across modern BEV architectures.",
    image: "/images/diagnostics-lab.jpg",
    metrics: [
      { label: "Cell Balance Delta", value: "0.012 V", status: "Optimal" },
      { label: "State of Health (SoH)", value: "96.4%", status: "Verified" },
      { label: "Isolation Resistance", value: "518 MΩ", status: "Safe" },
      { label: "Coolant Thermal Flow", value: "18.2 L/m", status: "Nominal" },
    ],
    checks: [
      "High-voltage pack insulation & contactor safety test",
      "DC fast-charge port & onboard inverter handshake",
      "Motor bearing acoustic & torque curve analysis",
      "Full printable & WhatsApp PDF health certificate",
    ],
    priceLkr: 19500,
  },
  {
    id: "hybrid",
    code: "SYS-HY02",
    tab: "Hybrid Analytics",
    title: "Hybrid Synergy & Inverter Diagnostics",
    description:
      "Precision evaluation of parallel and plug-in hybrid systems — diagnosing battery module degradation, regenerative braking efficiency, inverter cooling fans, and seamless ICE handoff.",
    image: "/images/mechanical-bay.jpg",
    metrics: [
      { label: "Pack Internal Resist.", value: "0.021 Ω", status: "Balanced" },
      { label: "Inverter Core Temp", value: "42 °C", status: "Cool" },
      { label: "Regen Recovery Eff.", value: "91.8%", status: "Optimal" },
      { label: "ICE Transition Lag", value: "140 ms", status: "Crisp" },
    ],
    checks: [
      "Individual hybrid battery block load-discharge testing",
      "Hybrid cooling fan & dust intake service audit",
      "E-CVT / DHT transmission actuator calibration",
      "Pre-purchase hybrid battery verification reports",
    ],
    priceLkr: 16500,
  },
  {
    id: "adas",
    code: "SYS-AD03",
    tab: "Light & ADAS",
    title: "Matrix Lighting & ADAS Sensor Calibration",
    description:
      "Millimeter-accurate calibration for adaptive cruise radar, lane-keeping optical cameras, blind-spot sonar, and adaptive matrix LED headlamps following windshield or suspension work.",
    image: "/images/bodywork-paint.jpg",
    metrics: [
      { label: "Front Radar Azimuth", value: "±0.08°", status: "Locked" },
      { label: "Optical Pitch Offset", value: "0.00°", status: "Aligned" },
      { label: "Matrix Beam Cut-off", value: "100%", status: "Calibrated" },
      { label: "360° Stitch Accuracy", value: "99.2%", status: "Sharp" },
    ],
    checks: [
      "Static & dynamic radar and LiDAR target alignment",
      "Matrix LED headlight beam photometry analysis",
      "360-degree surround camera seam recalibration",
      "Alternator ripple, AGM & LiFePO4 battery testing",
    ],
    priceLkr: 22000,
  },
  {
    id: "telemetry",
    code: "SYS-EC04",
    tab: "Full Telemetry",
    title: "OEM Factory Fault & Live Telemetry Scan",
    description:
      "Complete cross-module sweep spanning up to 90+ electronic control units — powertrain, transmission, chassis, climate, infotainment, and airbag safety modules — zero guesswork.",
    image: "/images/detailing-studio.jpg",
    metrics: [
      { label: "ECU Modules Scanned", value: "84 / 84", status: "Complete" },
      { label: "Active Fault Codes", value: "00", status: "Cleared" },
      { label: "CAN-Bus Latency", value: "1.4 ms", status: "Healthy" },
      { label: "Software Parity", value: "OEM Rev.", status: "Current" },
    ],
    checks: [
      "Full freeze-frame fault reading & live sensor graphing",
      "Air suspension height & damper solenoid test",
      "Turbo boost leak & fuel-trim correlation check",
      "Reset of service intervals & electronic park brakes",
    ],
    priceLkr: 14500,
  },
];

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  basePriceLkr: number;
  duration: string;
  recommendedFor: string;
  features: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "essential",
    name: "Essential Care",
    subtitle: "Periodic synthetic maintenance for daily drivers",
    basePriceLkr: 28500,
    duration: "2.5 – 3 hrs",
    recommendedFor: "Every 10,000 km or 6 months",
    features: [
      "Full-synthetic OEM-spec engine oil & genuine filter",
      "45-point mechanical & undercarriage safety audit",
      "Brake pad thickness & rotor wear measurement",
      "Coolant, brake & washer fluid top-up",
      "Computerized fault code sweep & service reset",
      "Executive exterior foam wash & cabin vacuum",
    ],
  },
  {
    id: "grand-tourer",
    name: "Grand Tourer",
    subtitle: "Comprehensive performance & chassis precision",
    badge: "Most Popular",
    basePriceLkr: 54000,
    duration: "4 – 6 hrs",
    recommendedFor: "Every 20,000 km or annual service",
    features: [
      "Everything in Essential Care, plus:",
      "Air, cabin (carbon) & fuel filter renewal",
      "Pressurized brake fluid moisture flush",
      "Throttle body & intake carbon cleaning",
      "4-wheel laser alignment & road-force balancing",
      "Battery load test & alternator ripple report",
      "WhatsApp digital inspection photo journal",
    ],
  },
  {
    id: "atelier-signature",
    name: "Atelier Signature",
    subtitle: "Concierge mechanical overhaul + showroom restoration",
    badge: "Flagship",
    basePriceLkr: 118000,
    duration: "1 – 2 days",
    recommendedFor: "Collector, luxury European & exotic vehicles",
    features: [
      "Everything in Grand Tourer, plus:",
      "Gearbox & differential synthetic fluid service",
      "Suspension bush, damper & air-matic calibration",
      "Single-stage gloss enhancement machine polish",
      "Leather deep-clean & matte UV conditioning",
      "Complimentary door-to-door concierge pickup",
      "Priority bay & dedicated master engineer",
    ],
  },
  {
    id: "ev-hybrid-shield",
    name: "EV / Hybrid Shield",
    subtitle: "Specialized care for electrified powertrains",
    basePriceLkr: 36500,
    duration: "3 – 4 hrs",
    recommendedFor: "Annual check for EVs & PHEVs",
    features: [
      "Full high-voltage battery State-of-Health report",
      "Inverter & battery thermal coolant inspection",
      "Hybrid cooling fan & dust filtration service",
      "Regenerative brake caliper slide lubrication",
      "Chassis, suspension & EV tire load-wear check",
      "ADAS sensor & matrix headlight check",
    ],
  },
];

export const VEHICLE_CLASSES = [
  { id: "compact", label: "Compact / Sedan", multiplier: 1.0 },
  { id: "executive", label: "Executive / Coupe", multiplier: 1.25 },
  { id: "suv", label: "Luxury SUV / 4x4", multiplier: 1.45 },
  { id: "ev", label: "Hybrid / Electric", multiplier: 1.2 },
  { id: "exotic", label: "Supercar / Exotic", multiplier: 1.85 },
];

export const ESTIMATOR_ADDONS = [
  { id: "ev-scan", label: "EV / Hybrid Battery Health Audit", priceLkr: 16500, hours: 1 },
  { id: "ac-sterile", label: "A/C Ozone Sterilization & Gas Recharge", priceLkr: 14500, hours: 1 },
  { id: "ceramic-lite", label: "SiO₂ Ceramic Gloss Sealant (12-Month)", priceLkr: 24000, hours: 2 },
  { id: "interior", label: "Interior Sanctum Leather Deep Clean", priceLkr: 19500, hours: 2 },
  { id: "brake-flush", label: "Performance DOT 5.1 Brake Purge", priceLkr: 12000, hours: 0.75 },
  { id: "pickup", label: "Colombo Concierge Pickup & Drop-off", priceLkr: 6500, hours: 0.5 },
];

export const MARQUES = [
  "PORSCHE",
  "MASERATI",
  "MERCEDES-AMG",
  "BMW M",
  "AUDI SPORT",
  "RANGE ROVER",
  "FERRARI",
  "LEXUS",
  "VOLVO",
  "BENTLEY",
  "ASTON MARTIN",
  "TESLA",
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "WhatsApp Concierge Booking",
    desc: "Message us on 076 777 3029 or lock a slot online in 30 seconds. Receive instant bay confirmation and optional flatbed pickup.",
  },
  {
    step: "02",
    title: "Digital Telemetry & Intake",
    desc: "Full 84-module electronic sweep and high-res photo walkaround delivered straight to your WhatsApp before a single bolt turns.",
  },
  {
    step: "03",
    title: "Transparent Approval",
    desc: "Clear itemized LKR estimate covering genuine OEM parts and labor — zero surprise add-ons, approved directly on chat.",
  },
  {
    step: "04",
    title: "Precision Work & Handover",
    desc: "Factory-spec completion, multi-stage road verification, complimentary foam wash, and espresso lounge handover.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dinesh Jayawardena",
    role: "Porsche Macan S · Colombo 07",
    quote:
      "The WhatsApp photo updates alone put Kronos Autohaus miles ahead of every dealership I have tried in Colombo. My air-suspension calibration was spotless and delivered early.",
    rating: 5,
  },
  {
    name: "Natasha Perera",
    role: "Mercedes-EQE 350 · Nawala",
    quote:
      "Finally an independent center that genuinely understands high-voltage EVs. Their battery health PDF report gave me complete confidence before a long down-south drive.",
    rating: 5,
  },
  {
    name: "Rohan Wickramasinghe",
    role: "BMW M340i · Rajagiriya",
    quote:
      "Booked a paint correction and ceramic shield at 10 PM via WhatsApp and they confirmed by 7:30 AM. The mirror finish under the studio lights literally stopped me in my tracks.",
    rating: 5,
  },
];

export const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Main Arrival & Inspection Bay",
    category: "Atelier",
    caption: "Obsidian epoxy bays lit with calibrated 5500K linear LEDs for defect detection.",
    image: "/images/hero-car.jpg",
    span: "md:col-span-2",
  },
  {
    id: "g2",
    title: "Powertrain & Lift Station",
    category: "Mechanical",
    caption: "Twin-turbo and V8/V12 engine bay precision with torque-calibrated instrumentation.",
    image: "/images/mechanical-bay.jpg",
    span: "",
  },
  {
    id: "g3",
    title: "EV & Hybrid Diagnostics Lab",
    category: "Diagnostics",
    caption: "Shielded high-voltage scanning rig built for modern European and electric SUVs.",
    image: "/images/diagnostics-lab.jpg",
    span: "md:col-span-2",
  },
  {
    id: "g4",
    title: "Downdraft Paint Booth",
    category: "Bodywork",
    caption: "Pressurized dust-free paint chamber delivering optical-grade clear-coat depth.",
    image: "/images/bodywork-paint.jpg",
    span: "",
  },
  {
    id: "g5",
    title: "Ceramic & Correction Studio",
    category: "Detailing",
    caption: "Multi-stage rotary and dual-action refinement beneath hexagonal light grids.",
    image: "/images/detailing-studio.jpg",
    span: "",
  },
  {
    id: "g6",
    title: "Client Espresso Lounge",
    category: "Hospitality",
    caption: "Relax behind floor-to-ceiling acoustic glass overlooking active service bays.",
    image: "/images/lounge-facility.jpg",
    span: "md:col-span-2",
  },
  {
    id: "g7",
    title: "24/7 Flatbed Night Dispatch",
    category: "Recovery",
    caption: "Zero-angle hydraulic loading engineered for rain-slicked city emergencies.",
    image: "/images/recovery-tow.jpg",
    span: "md:col-span-3",
  },
];

export const STATS = [
  { value: "14+", label: "Years Precision Care" },
  { value: "4,800+", label: "Vehicles Restored" },
  { value: "84", label: "ECU Modules Scanned" },
  { value: "24/7", label: "Flatbed Recovery" },
];
