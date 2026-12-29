import type { MegaMenuColumn } from "./apps-menu";
import { freightForwardingSectors, freightForwardingHref } from "./freight-forwarding";
import { pharmaIndustries, pharmaIndustryHref } from "./pharma-industries";

export const industriesMegaMenu: MegaMenuColumn[] = [
   {
    titleKey: "menu.industries.garmentsTextile",
    accentClass: "text-violet-500",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.textile",
        href: "/industries/manufacturing/textile",
      },
      {
        labelKey: "modules.industries.links.garments",
        href: "/industries/garments",
      },
      {
        labelKey: "modules.industries.links.accessories",
        href: "/industries/accessories",
      },
      {
        labelKey: "modules.industries.links.buyingHouse",
        href: "/industries/buying-house",
      },
      {
        labelKey: "modules.industries.links.merchandising",
        href: "/industries/merchandising",
      },
    ],
  },
  {
    titleKey: "menu.industries.fmcg",
    accentClass: "text-amber-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.fmcgFood",
        href: "/industries/fmcg/food",
      },
      {
        labelKey: "menu.industries.fmcgBeverages",
        href: "/industries/fmcg/beverages",
      },
      {
        labelKey: "menu.industries.fmcgPersonalCare",
        href: "/industries/fmcg/personal-care",
      },
      {
        labelKey: "menu.industries.fmcgHomeCare",
        href: "/industries/fmcg/home-care",
      },
      {
        labelKey: "menu.industries.fmcgHealthHygiene",
        href: "/industries/fmcg/health-hygiene",
      },
      {
        labelKey: "menu.industries.fmcgBabyCare",
        href: "/industries/fmcg/baby-care",
      },
      {
        labelKey: "menu.industries.fmcgTobacco",
        href: "/industries/fmcg/tobacco",
      },
      {
        labelKey: "menu.industries.fmcgPetCare",
        href: "/industries/fmcg/pet-care",
      },
    ],
  },
  {
    titleKey: "menu.industries.groupOfIndustries",
    accentClass: "text-fuchsia-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.groupManufacturing",
        href: "/industries/group/manufacturing",
      },
      {
        labelKey: "menu.industries.groupTextiles",
        href: "/industries/group/textiles",
      },
      {
        labelKey: "menu.industries.groupPharmaceuticals",
        href: "/industries/group/pharmaceuticals",
      },
      {
        labelKey: "menu.industries.groupHeavyIndustry",
        href: "/industries/group/heavy-industry",
      },
      {
        labelKey: "menu.industries.groupFinancialServices",
        href: "/industries/group/financial-services",
      },
    ],
  },
  {
    titleKey: "menu.industries.pharma",
    accentClass: "text-blue-600",
    underlineClass: "bg-border",
    links: [
      { labelKey: "menu.industries.pharmaceutical", href: "/industries/pharma" },
      { labelKey: "menu.industries.coreMedicineSystems", href: "/industries/pharma/core-medicine-systems" },
      ...pharmaIndustries.map((slug) => ({
        labelKey: `menu.industries.medicineSystems.${slug}`,
        href: pharmaIndustryHref(slug),
      })),
    ],
  },
  {
    titleKey: "menu.industries.manufacturing",
    accentClass: "text-orange-500",
    underlineClass: "bg-border",
    links: [
      { labelKey: "modules.industries.links.steel", href: "/industries/steel" },
      {
        labelKey: "menu.industries.metal",
        href: "/industries/manufacturing/metal",
      },
      {
        labelKey: "menu.industries.furniture",
        href: "/industries/manufacturing/furniture",
      },
      {
        labelKey: "modules.industries.links.agroRice",
        href: "/industries/agro-rice",
      },
      {
        labelKey: "modules.industries.links.feedMill",
        href: "/industries/feed-mill",
      },
    ],
  },
  {
    titleKey: "menu.industries.realEstate",
    accentClass: "text-rose-500",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.realEstateAgency",
        href: "/industries/realestate/real-estate-agency",
      },
      {
        labelKey: "menu.industries.architectureFirm",
        href: "/industries/realestate/architecture-firm",
      },
      {
        labelKey: "menu.industries.construction",
        href: "/industries/realestate/construction",
      },
    ],
  },
  {
    titleKey: "menu.industries.health",
    accentClass: "text-teal-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.healthHospital",
        href: "/industries/health/hospital",
      },
      {
        labelKey: "menu.industries.healthMedicalCenter",
        href: "/industries/health/medical-center",
      },
      {
        labelKey: "menu.industries.healthDiagnosticCenter",
        href: "/industries/health/diagnostic-center",
      },
      {
        labelKey: "menu.industries.healthMedicalCollege",
        href: "/industries/health/medical-college",
      },
      {
        labelKey: "menu.industries.healthPharmacy",
        href: "/industries/health/pharmacy",
      },
    ],
  },
  {
    titleKey: "menu.industries.consulting",
    accentClass: "text-indigo-500",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.accountingFirm",
        href: "/industries/consulting/accounting-firm",
      },
      {
        labelKey: "menu.industries.marketingAgency",
        href: "/industries/consulting/marketing-agency",
      },
      {
        labelKey: "menu.industries.talentAcquisition",
        href: "/industries/consulting/talent-acquisition",
      },
      {
        labelKey: "menu.industries.auditCertification",
        href: "/industries/consulting/audit-certification",
      },
      {
        labelKey: "modules.industries.links.travelAgency",
        href: "/industries/consulting/travel-agency",
      },
    ],
  },
  {
    titleKey: "menu.industries.freightForwarding",
    accentClass: "text-sky-600",
    underlineClass: "bg-border",
    links: [
      { labelKey: "menu.industries.freightForwarding", href: "/industries/freight-forwarding" },
      ...freightForwardingSectors.map((slug) => ({
        labelKey: `menu.industries.freightSectors.${slug}`,
        href: freightForwardingHref(slug),
      })),
    ],
  },
  {
    titleKey: "menu.industries.education",
    accentClass: "text-emerald-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "modules.industries.links.school",
        href: "/industries/school",
      },
      {
        labelKey: "modules.industries.links.college",
        href: "/industries/college",
      },
      {
        labelKey: "modules.industries.links.university",
        href: "/industries/university",
      },
      { labelKey: "modules.industries.links.lms", href: "/industries/lms" },
    ],
  },
   {
    titleKey: "menu.industries.foodHospitality",
    accentClass: "text-sky-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.restaurant",
        href: "/industries/food&hospitality/restaurant",
      },
      {
        labelKey: "menu.industries.fastFood",
        href: "/industries/food&hospitality/fast-food",
      },
      {
        labelKey: "menu.industries.guestHouse",
        href: "/industries/food&hospitality/guest-house",
      },
      {
        labelKey: "menu.industries.beverageDistributor",
        href: "/industries/food&hospitality/beverage-distributor",
      },
      {
        labelKey: "menu.industries.hotel",
        href: "/industries/food&hospitality/hotel",
      },
    ],
  },
  {
    titleKey: "menu.industries.retail",
    accentClass: "text-teal-600",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "menu.industries.bookStore",
        href: "/industries/retail/book-store",
      },
      {
        labelKey: "menu.industries.clothingStore",
        href: "/industries/retail/clothing-store",
      },
      {
        labelKey: "menu.industries.furnitureStore",
        href: "/industries/retail/furniture-store",
      },
      {
        labelKey: "menu.industries.groceryStore",
        href: "/industries/retail/grocery-store",
      },
      {
        labelKey: "menu.industries.hardwareStore",
        href: "/industries/retail/hardware-store",
      },
      {
        labelKey: "menu.industries.toyStore",
        href: "/industries/retail/toy-store",
      },
    ],
  },
  {
    titleKey: "menu.industries.others",
    accentClass: "text-primary",
    underlineClass: "bg-border",
    links: [
      {
        labelKey: "modules.industries.links.ecommerce",
        href: "/industries/ecommerce",
      },
      { labelKey: "modules.industries.links.ngo", href: "/industries/ngo" },
      { labelKey: "modules.industries.links.tv", href: "/industries/tv" },
    ],
  },
];

// Freight sector pages are discoverable through the directory and landing page.
export const industriesHeaderMenu = industriesMegaMenu.map((column) =>
  column.titleKey === "menu.industries.freightForwarding"
    ? {
        ...column,
        titleKey: "menu.industries.logisticsManagement",
        links: column.links.filter((link) => link.href === "/industries/freight-forwarding"),
      }
    : column,
);
