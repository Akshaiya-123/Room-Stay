export const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export interface SiteConfig {
  brandName: string;
  descriptor: string;
  tagline: string;
  locationLabel: string;
  shortLocation: string;
  siteUrl: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  contactEmail: string;
  addressLine: string;
  addressNote: string;
  directionsUrl: string;
  mapEmbedUrl: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    ogImage: string;
    googleSiteVerification: string;
    googleAnalyticsId: string;
  };
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
  disclaimers: {
    imageryNotice: string;
    pricingNotice: string;
    enquiryNotice: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: "MIST & MOSS",
  descriptor: "A Curated Stay Experience",
  tagline: "Your Munnar Escape Starts Here.",
  locationLabel: "MUNNAR · KERALA · INDIA",
  shortLocation: "Munnar, Kerala, India",
  siteUrl: "https://mistandmoss.example.com",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+91 XXXXX XXXXX (Client WhatsApp Placeholder)",
  contactEmail: "stays@mistandmoss.example.com",
  addressLine: "[Property Address Line — Replace with Verified Client Address], Munnar, Idukki District, Kerala",
  addressNote:
    "Exact property address, landmark directions, and coordinates are configurable once client property details are finalized.",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Munnar+Kerala+India",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=77.0150%2C10.0550%2C77.1150%2C10.1250&layer=mapnik&marker=10.0889%2C77.0595",
  seo: {
    defaultTitle: "MIST & MOSS | Curated Rooms & Mountain Stays in Munnar, Kerala",
    defaultDescription:
      "Discover comfortable budget and premium rooms in Munnar, Kerala. Compare stays, explore mountain-view suites and cozy rooms, and send direct booking enquiries via WhatsApp.",
    keywords: [
      "Rooms in Munnar",
      "Budget rooms in Munnar",
      "Premium rooms in Munnar",
      "Best stays in Munnar",
      "Accommodation in Munnar",
      "Munnar room booking",
      "Family stays in Munnar",
      "Couple stays in Munnar",
      "Mountain view rooms in Munnar",
      "Affordable accommodation in Munnar",
    ],
    ogImage: "/images/hero-munnar.jpg",
    googleSiteVerification: "",
    googleAnalyticsId: "",
  },
  socialLinks: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  disclaimers: {
    imageryNotice:
      "All room and landscape photographs shown on this demonstration platform are representative demo imagery until verified property photographs are supplied by the client.",
    pricingNotice:
      "All prices are estimates based on your selected rooms and dates. Final availability and pricing will be confirmed by the property.",
    enquiryNotice:
      "Submitting an enquiry opens WhatsApp with your prepared booking summary. Reservations are only confirmed once manually verified by our team.",
  },
};
