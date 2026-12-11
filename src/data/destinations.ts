export interface StayBenefit {
  number: string;
  title: string;
  description: string;
  iconName: "Wallet" | "BedDouble" | "MessageCircle" | "Compass" | "Users";
}

export interface MunnarExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Landscapes" | "Tea Gardens" | "Rooms" | "Nature";
  aspect: "tall" | "wide" | "square";
}

export const whyChooseBenefits: StayBenefit[] = [
  {
    number: "01",
    title: "Options for Different Budgets",
    description:
      "Compare elevated Premium Collection suites alongside thoughtfully priced Comfort Collection rooms—every space selected for warmth and cleanliness.",
    iconName: "Wallet",
  },
  {
    number: "02",
    title: "Comfortable Rooms",
    description:
      "Restful beds, calming nature-inspired palettes, and practical room layouts designed so you wake refreshed for early morning Munnar drives.",
    iconName: "BedDouble",
  },
  {
    number: "03",
    title: "Easy Booking Enquiries",
    description:
      "Plan your dates, select preferred rooms, review transparent price estimates, and send a complete structured enquiry directly via WhatsApp.",
    iconName: "MessageCircle",
  },
  {
    number: "04",
    title: "Convenient Stay Selection",
    description:
      "Mix and match different room categories within one enquiry—ideal when friends or extended families travel together with varied preferences.",
    iconName: "Compass",
  },
  {
    number: "05",
    title: "Accommodation for Different Travellers",
    description:
      "Whether visiting Munnar as a couple, small family, or weekend explorer, choose room combinations scaled accurately to your group size.",
    iconName: "Users",
  },
];

export const munnarExperiences: MunnarExperience[] = [
  {
    id: "tea-gardens",
    title: "Endless Tea Gardens",
    subtitle: "Emerald Slopes",
    description:
      "Wander along winding estate lanes carpeted in manicured tea bushes where cool hill breezes carry the scent of fresh leaves.",
    image: "/images/exp-tea-gardens.jpg",
    imageAlt: "Terraced emerald tea plantations winding across hillsides in Munnar, Kerala",
  },
  {
    id: "viewpoints",
    title: "Misty Mountain Viewpoints",
    subtitle: "Highland Horizons",
    description:
      "Watch clouds drift across dramatic Western Ghats ridges from elevated viewpoints made for quiet reflection and photography.",
    image: "/images/exp-viewpoints.jpg",
    imageAlt: "Soft morning mist drifting over serene hill-country water and lush green trees",
  },
  {
    id: "sunrise-spots",
    title: "Scenic Sunrise Spots",
    subtitle: "First Light Above Mist",
    description:
      "Set out before dawn to see golden sunlight break above layered valley fog—one of Munnar's most memorable rituals.",
    image: "/images/exp-sunrise.jpg",
    imageAlt: "Golden sunrise glowing over misty mountain ridges and cloud-filled valleys",
  },
  {
    id: "waterfalls",
    title: "Waterfalls",
    subtitle: "Monsoon & Forest Cascades",
    description:
      "Discover rocky cascades tucked along forest highways and lush slopes, especially vibrant during Kerala's misty seasons.",
    image: "/images/exp-waterfalls.jpg",
    imageAlt: "White water cascading down moss-covered dark rock cliffs surrounded by foliage",
  },
  {
    id: "nature-walks",
    title: "Nature Walks",
    subtitle: "Shaded Estate Trails",
    description:
      "Take unhurried morning walks beneath silver oak canopies and high-altitude flora at your own comfortable pace.",
    image: "/images/exp-nature-walks.jpg",
    imageAlt: "Tall slender shade trees rising above sculpted green tea slopes in Munnar",
  },
  {
    id: "local-kerala",
    title: "Local Kerala Experiences",
    subtitle: "Warm Hospitality & Chai",
    description:
      "Savour freshly brewed local tea, cardamom-scented mountain air, and the gentle rhythm of Kerala's beloved hill town.",
    image: "/images/exp-kerala-chai.jpg",
    imageAlt: "Two warm glasses of freshly brewed frothy Kerala chai resting on stone",
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "/images/gallery-balcony-hills.jpg",
    alt: "Sweeping mountain peaks and terraced tea estates in Munnar under crisp daylight",
    caption: "Layered Western Ghats peaks and tea slopes in Munnar",
    category: "Landscapes",
    aspect: "wide",
  },
  {
    id: "gal-2",
    src: "/images/intro-stay.jpg",
    alt: "Warmly lit wooden cottages nestled beneath tall forest trees",
    caption: "Timber stays tucked among quiet woodland foliage",
    category: "Nature",
    aspect: "tall",
  },
  {
    id: "gal-3",
    src: "/images/collection-premium.jpg",
    alt: "Warm timber suite lounge opening onto a shaded balcony",
    caption: "Premium Collection living space with balcony doors",
    category: "Rooms",
    aspect: "square",
  },
  {
    id: "gal-4",
    src: "/images/intro-hills.jpg",
    alt: "Scenic dirt lane bordered by tea bushes and tall shade trees in Munnar",
    caption: "Quiet estate pathways lined with silver oak trees",
    category: "Tea Gardens",
    aspect: "square",
  },
  {
    id: "gal-5",
    src: "/images/gallery-canyon.jpg",
    alt: "Sunlit misty gorge with waterfall plunging into lush green valley",
    caption: "Golden hour mist drifting above cascading valley waters",
    category: "Nature",
    aspect: "tall",
  },
  {
    id: "gal-6",
    src: "/images/room-valley-cottage.jpg",
    alt: "Warm teak-wood room interior opening onto lush tropical foliage",
    caption: "Natural wood craftsmanship and garden-facing glass",
    category: "Rooms",
    aspect: "wide",
  },
  {
    id: "gal-7",
    src: "/images/cta-munnar.jpg",
    alt: "Low clouds blanketing vibrant green tea plantations across Munnar hills",
    caption: "Evening mist settling across rolling Munnar hills",
    category: "Tea Gardens",
    aspect: "wide",
  },
  {
    id: "gal-8",
    src: "/images/room-forest-wood.jpg",
    alt: "Calm bedroom corner with soft linen pillows and botanical print",
    caption: "Restful bedding details crafted for unhurried mornings",
    category: "Rooms",
    aspect: "square",
  },
];
