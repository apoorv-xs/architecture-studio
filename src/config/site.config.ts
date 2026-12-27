export type Typology = "Residential" | "Commercial" | "Hospitality" | "Interiors";
export type CurrencyCode = "INR" | "AED" | "GBP";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/architecture-studio";
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export interface MaterialSwatch {
  name: string;
  finish: string;
  origin: string;
  hex: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  typology: Typology;
  location: string;
  year: string;
  areaSqft: string;
  status: "Completed" | "In Construction" | "Concept";
  budgetBand: Record<CurrencyCode, string>;
  scope: string[];
  summary: string;
  narrative: string;
  heroImage: string;
  heroWidth: number;
  heroHeight: number;
  beforeImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  materials: MaterialSwatch[];
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export interface SiteConfig {
  studioName: string;
  principalName: string;
  registrationLabel: string;
  monogram: string;
  tagline: string;
  themeStorageKey: string;
  dayThemeLabel: string;
  nightThemeLabel: string;
  heroHeadline: string;
  heroSubline: string;
  heroImage: string;
  heroImageNight: string;
  heroImageAlt: string;
  heroImageWidth: number;
  heroImageHeight: number;
  established: string;
  activeCommissions: string;
  practiceBase: string;
  cityCode: string;
  timeZone: string;
  timeZoneLabel: string;
  defaultCurrency: CurrencyCode;
  currencies: CurrencyCode[];
  whatsappNumber: string;
  email: string;
  phoneDisplay: string;
  coordinates: string;
  palette: {
    day: {
      bg: string;
      surface: string;
      ink: string;
      muted: string;
      accent: string;
      hairline: string;
    };
    night: {
      bg: string;
      surface: string;
      ink: string;
      muted: string;
      accent: string;
      hairline: string;
    };
  };
  briefOptions: {
    typologies: Typology[];
    scales: Record<CurrencyCode, string[]>;
    cities: string[];
  };
  copy: {
    worksEyebrow: string;
    worksHeading: string;
    processHeading: string;
    briefHeading: string;
    briefSubline: string;
    briefPlaceholder: string;
  };
  projects: ProjectItem[];
  process: ProcessStage[];
}

export const siteConfig: SiteConfig = {
  studioName: "Kovalam Atelier",
  principalName: "Ar. Arjun Menon",
  registrationLabel: "COA Registered Architect",
  monogram: "KA",
  tagline: "Architecture & Spatial Interiors",
  themeStorageKey: "arch_studio_theme",
  dayThemeLabel: "Daylight limestone theme",
  nightThemeLabel: "Evening basalt theme",
  heroHeadline: "Quiet architecture shaped by monsoon light, stone, and air.",
  heroSubline:
    "I design private residences, coastal retreats, and restrained interiors across Kerala and Dubai, working directly from first site walk to handover.",
  heroImage: "/images/hero-courtyard.webp",
  heroImageNight: "/images/hero-courtyard-night.webp",
  heroImageAlt: "Limestone and board-formed concrete residence with reflecting pool and teak louvers",
  heroImageWidth: 1344,
  heroImageHeight: 756,
  established: "2018",
  activeCommissions: "04",
  practiceBase: "Trivandrum, Kerala",
  cityCode: "TRV",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  defaultCurrency: "INR",
  currencies: ["INR", "AED", "GBP"],
  whatsappNumber: "917012945209",
  email: "studio@kovalamatelier.com",
  phoneDisplay: "+91 70129 45209",
  coordinates: "8.5241 N, 76.9366 E",
  palette: {
    day: {
      bg: "#ECEAE5",
      surface: "#E2DED6",
      ink: "#161616",
      muted: "#524E48",
      accent: "#7A4C31",
      hairline: "#CDC7BC"
    },
    night: {
      bg: "#141311",
      surface: "#1D1B18",
      ink: "#EFECE6",
      muted: "#A8A29E",
      accent: "#C69C6D",
      hairline: "#2E2B26"
    }
  },
  briefOptions: {
    typologies: ["Residential", "Commercial", "Hospitality", "Interiors"],
    scales: {
      INR: ["Under 40L", "40L to 1.2Cr", "1.2Cr to 3Cr", "3Cr+"],
      AED: ["Under 1M", "1M to 3M", "3M to 6M", "6M+"],
      GBP: ["Under 250k", "250k to 750k", "750k to 1.5M", "1.5M+"]
    },
    cities: ["Trivandrum", "Kochi", "Dubai", "London"]
  },
  copy: {
    worksEyebrow: "Selected Index",
    worksHeading: "Selected works",
    processHeading: "From raw plot to handover.",
    briefHeading: "Begin a conversation about your site.",
    briefSubline:
      "Select your project type, approximate scale, and city to open a pre-filled WhatsApp or email brief directly with me.",
    briefPlaceholder: "Share plot dimensions, existing structure (if any), and target handover timeline."
  },
  projects: [
    {
      slug: "courtyard-house-04",
      index: "01",
      title: "Courtyard House 04",
      typology: "Residential",
      location: "Kowdiar, Trivandrum",
      year: "2026",
      areaSqft: "6,400 sq ft",
      status: "Completed",
      budgetBand: {
        INR: "2.4 Cr",
        AED: "4.8M AED",
        GBP: "1.4M GBP"
      },
      scope: ["Architecture", "Interior Architecture", "Landscape", "Lighting"],
      summary:
        "A limestone family home organized around a shaded water court that cools the living volume through coastal cross-ventilation.",
      narrative:
        "Commissioned for a multi-generational plot in Kowdiar, the house turns away from street glare and opens inward to a double-height teak and travertine pavilion. Every wall junction is cast without applied trim so natural afternoon light carries the elevation.",
      heroImage: "/images/project-villa-after.webp",
      heroWidth: 1120,
      heroHeight: 630,
      beforeImage: "/images/project-villa-before.webp",
      beforeLabel: "Raw concrete shell",
      afterLabel: "Completed living pavilion",
      materials: [
        { name: "Honed Travertine", finish: "Matte filled slabs", origin: "20 mm · Italy", hex: "#D6CEC2" },
        { name: "Burma Teak", finish: "Natural oil louver", origin: "45 mm · Reclaimed", hex: "#7A5236" },
        { name: "Board Concrete", finish: "Timber grain cast", origin: "In-situ · Kerala", hex: "#8B8780" },
        { name: "Lime Plaster", finish: "Hand-troweled coat", origin: "Mineral · Rajasthan", hex: "#E6E2DA" }
      ]
    },
    {
      slug: "al-serkal-atelier",
      index: "02",
      title: "Al Serkal Atelier",
      typology: "Commercial",
      location: "Al Quoz, Dubai",
      year: "2026",
      areaSqft: "3,850 sq ft",
      status: "Completed",
      budgetBand: {
        INR: "1.9 Cr",
        AED: "3.1M AED",
        GBP: "680k GBP"
      },
      scope: ["Adaptive Reuse", "Exhibition Fit-Out", "Custom Millwork"],
      summary:
        "A former industrial bay converted into a material library and private collector gallery lit by a single curved north-facing skylight.",
      narrative:
        "Stripping back two layers of office partitions revealed generous warehouse proportions. A continuous honed limestone counter anchors client reviews while acoustic lime-plaster arches soften midday desert light into an even gallery wash.",
      heroImage: "/images/project-commercial.webp",
      heroWidth: 1200,
      heroHeight: 900,
      materials: [
        { name: "Cream Limestone", finish: "Sandblasted block", origin: "30 mm · Oman", hex: "#DDD5C7" },
        { name: "Smoked Oak", finish: "Wire-brushed veneer", origin: "FSC · Europe", hex: "#634C3A" },
        { name: "Mineral Plaster", finish: "Chalk acoustic coat", origin: "12 mm · Lime", hex: "#E9E5DD" }
      ]
    },
    {
      slug: "varkala-cliff-pavilion",
      index: "03",
      title: "Varkala Cliff Pavilion",
      typology: "Hospitality",
      location: "Varkala, Kerala",
      year: "2025",
      areaSqft: "11,200 sq ft",
      status: "Completed",
      budgetBand: {
        INR: "5.2 Cr",
        AED: "7.4M AED",
        GBP: "1.8M GBP"
      },
      scope: ["Masterplanning", "Pavilion Architecture", "Pool Terrace"],
      summary:
        "Six cantilevered basalt suites perched above the Arabian Sea, built for deep evening shade, low-glare lighting, and coastal durability.",
      narrative:
        "Rather than competing with the cliff horizon, the roof plane runs strictly parallel to the water line. Salt-resistant laterite, local basalt stone, and concealed warm recessed beams let the pavilion sit naturally against the dusk skyline.",
      heroImage: "/images/project-hospitality.webp",
      heroWidth: 1152,
      heroHeight: 864,
      materials: [
        { name: "Kerala Basalt", finish: "Flamed thermal slab", origin: "40 mm · Local", hex: "#353330" },
        { name: "Aged Teak Deck", finish: "Quarter-sawn marine", origin: "25 mm · Kiln", hex: "#6B4A31" },
        { name: "Bronze Hardware", finish: "Living patina", origin: "Custom · Cast", hex: "#8B6F47" }
      ]
    },
    {
      slug: "jumeirah-sanctuary",
      index: "04",
      title: "Jumeirah Residence",
      typology: "Interiors",
      location: "Jumeirah Bay, Dubai",
      year: "2026",
      areaSqft: "4,900 sq ft",
      status: "In Construction",
      budgetBand: {
        INR: "3.1 Cr",
        AED: "5.2M AED",
        GBP: "1.25M GBP"
      },
      scope: ["Interior Architecture", "Kitchen Millwork", "Bespoke Furniture"],
      summary:
        "A waterfront residence built around smoked oak cabinetry, brushed bronze reveals, and a carved travertine dining island.",
      narrative:
        "Designed for a collector couple seeking calm after travel, every appliance and service seam disappears behind floor-to-ceiling timber planes. Daylight reflects softly off unfilled Roman travertine throughout the morning.",
      heroImage: "/images/project-interiors.webp",
      heroWidth: 1152,
      heroHeight: 864,
      materials: [
        { name: "Roman Travertine", finish: "Vein-cut honed", origin: "30 mm · Tivoli", hex: "#C8BFB0" },
        { name: "Brushed Bronze", finish: "Hand-rubbed satin", origin: "3 mm · Sheet", hex: "#85694B" },
        { name: "Fumed Oak", finish: "Full-height panel", origin: "22 mm · Engineered", hex: "#4D3D30" }
      ]
    },
    {
      slug: "veranda-house",
      index: "05",
      title: "Veranda House",
      typology: "Residential",
      location: "Panampilly Nagar, Kochi",
      year: "2025",
      areaSqft: "5,100 sq ft",
      status: "Completed",
      budgetBand: {
        INR: "1.8 Cr",
        AED: "3.6M AED",
        GBP: "980k GBP"
      },
      scope: ["Architecture", "Custom Facade", "Passive Cooling"],
      summary:
        "Deep timber verandas wrap an urban corner plot to buffer tropical rain while creating outdoor dining rooms for every season.",
      narrative:
        "Built on a tight residential parcel in Kochi, the house recaptures privacy through elevated courtyard planters and operable teak shutters that track prevailing afternoon breezes.",
      heroImage: "/images/hero-courtyard.webp",
      heroWidth: 1344,
      heroHeight: 756,
      materials: [
        { name: "Fair-Faced Concrete", finish: "Matte sealed", origin: "In-situ · Kochi", hex: "#949089" },
        { name: "Laterite Stone", finish: "Dressed local block", origin: "200 mm · Malabar", hex: "#8C5239" },
        { name: "Reclaimed Teak", finish: "Operable screens", origin: "40 mm · Heritage", hex: "#6E4B32" }
      ]
    },
    {
      slug: "founders-suite",
      index: "06",
      title: "Founders Suite",
      typology: "Interiors",
      location: "DIFC, Dubai",
      year: "2025",
      areaSqft: "2,600 sq ft",
      status: "Completed",
      budgetBand: {
        INR: "1.4 Cr",
        AED: "2.6M AED",
        GBP: "580k GBP"
      },
      scope: ["Executive Fit-Out", "Acoustic Engineering", "Lighting"],
      summary:
        "A private investment office trading glass-box sterility for warm acoustic plaster, solid stone work tables, and controlled daylight.",
      narrative:
        "Designed for focused decision-making rather than spectacle, the suite pairs a continuous limestone reading gallery with timber-lined meeting rooms overlooking the skyline.",
      heroImage: "/images/project-commercial.webp",
      heroWidth: 1200,
      heroHeight: 900,
      materials: [
        { name: "Acoustic Plaster", finish: "Fine sand mineral", origin: "15 mm · Seamless", hex: "#E4DFD5" },
        { name: "Honed Dolomite", finish: "Matte slab", origin: "30 mm · Turkey", hex: "#CFC9BF" },
        { name: "Walnut Timber", finish: "Slatted baffle", origin: "28 mm · Solid", hex: "#5A4230" }
      ]
    }
  ],
  process: [
    {
      step: "01",
      title: "Site study & spatial brief",
      duration: "Weeks 1 to 2",
      summary:
        "Every commission begins on the ground, reading sun angles, wind corridors, neighboring privacy lines, and how you actually live or host inside the space.",
      deliverables: ["Site analysis dossier", "Program & budget band", "Preliminary massing study"]
    },
    {
      step: "02",
      title: "Concept architecture & materiality",
      duration: "Weeks 3 to 6",
      summary:
        "I translate the brief into clear floor plans, volumetric daylight studies, and a physical palette of stone, timber, and lime plaster before detailing begins.",
      deliverables: ["Architectural plans & sections", "Physical material board", "Atmospheric lighting studies"]
    },
    {
      step: "03",
      title: "Technical drawings & approvals",
      duration: "Weeks 7 to 12",
      summary:
        "Full construction documentation coordinated with structural and MEP engineers so contractors build accurately without costly site improvisation.",
      deliverables: ["Permit & authority sets", "Joinery & stone schedules", "Tender BOQ coordination"]
    },
    {
      step: "04",
      title: "Site supervision & handover",
      duration: "Construction duration",
      summary:
        "I conduct periodic site reviews through finishing, custom lighting focus, and furniture placement until final handover.",
      deliverables: ["Site quality reviews", "Lighting & snag walk", "As-built care manual"]
    }
  ]
};
