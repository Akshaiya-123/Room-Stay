export type RoomCategoryKey = "premium" | "comfort";

export interface RoomCollectionInfo {
  key: RoomCategoryKey;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface RoomOption {
  id: string;
  slug: string;
  name: string;
  category: RoomCategoryKey;
  categoryLabel: "Premium" | "Comfort";
  collectionTitle: string;
  shortDescription: string;
  fullDescription: string;
  pricePerNight: number;
  maxOccupancy: number;
  bedConfiguration: string;
  roomSizeNote: string;
  image: string;
  imageAlt: string;
  gallery: Array<{
    src: string;
    alt: string;
  }>;
  amenities: string[];
  highlights: string[];
  featuredEditorialTag: string;
}

export const roomCollections: Record<RoomCategoryKey, RoomCollectionInfo> = {
  premium: {
    key: "premium",
    label: "A · Elevated Mountain Living",
    title: "Premium Collection",
    description:
      "For travellers who appreciate extra comfort, thoughtful interiors and a memorable place to unwind.",
    image: "/images/collection-premium.jpg",
    imageAlt:
      "Representative warm timber and woven-cane lounge opening onto lush greenery in Munnar",
  },
  comfort: {
    key: "comfort",
    label: "B · Thoughtful Value Stays",
    title: "Comfort Collection",
    description:
      "Comfortable and thoughtfully selected stays for travellers who want to enjoy Munnar without stretching their budget.",
    image: "/images/collection-comfort.jpg",
    imageAlt:
      "Representative timber-clad cottage bedroom with inviting white bedding and natural window light",
  },
};

export const roomsData: RoomOption[] = [
  {
    id: "mountain-view-suite",
    slug: "mountain-view-suite",
    name: "Mountain View Suite",
    category: "premium",
    categoryLabel: "Premium",
    collectionTitle: "Premium Collection",
    shortDescription:
      "Spacious sunlit interiors framed by warm timber doors, panoramic hill air, and a private balcony built for unhurried Munnar mornings.",
    fullDescription:
      "Designed for guests seeking room to breathe after scenic days across Munnar's tea valleys. The Mountain View Suite pairs generous floor space with handcrafted wood textures, premium bedding, and a private balcony where morning mist drifts over surrounding greenery.",
    pricePerNight: 4999,
    maxOccupancy: 2,
    bedConfiguration: "1 King-Size Bed",
    roomSizeNote: "Spacious Suite Layout",
    image: "/images/room-mountain-suite.jpg",
    imageAlt:
      "Representative Mountain View Suite featuring warm wood floors, crisp white king bedding, and tall glass doors",
    gallery: [
      {
        src: "/images/room-mountain-suite.jpg",
        alt: "Mountain View Suite sunlit bedroom with handcrafted wooden bench and terrace doors",
      },
      {
        src: "/images/room-mountain-balcony.jpg",
        alt: "Mountain View Suite plush headboard, warm bedside lamps, and soft drapery",
      },
      {
        src: "/images/collection-premium.jpg",
        alt: "Mountain View Suite private lounge seating overlooking verdant foliage",
      },
    ],
    amenities: [
      "Panoramic mountain views",
      "Private balcony",
      "Premium bedding",
      "Warm sitting lounge",
      "En-suite bathroom",
    ],
    highlights: [
      "Spacious interiors crafted for slow mornings",
      "Dedicated balcony seating for misty tea breaks",
      "Warm timber finishes and abundant natural light",
    ],
    featuredEditorialTag: "Signature Suite",
  },
  {
    id: "forest-retreat-room",
    slug: "forest-retreat-room",
    name: "Forest Retreat Room",
    category: "premium",
    categoryLabel: "Premium",
    collectionTitle: "Premium Collection",
    shortDescription:
      "Nature-inspired interiors surrounded by quiet woodland air, anchored by a comfortable king-size bed and private sitting nook.",
    fullDescription:
      "Tucked into tranquil greenery, the Forest Retreat Room offers an intimate, restorative base in Munnar. Thoughtful wooden panelling, warm ambient lighting, and a cosy private sitting area create a calm atmosphere for couples and solo explorers alike.",
    pricePerNight: 3999,
    maxOccupancy: 2,
    bedConfiguration: "1 King-Size Bed",
    roomSizeNote: "Generous Retreat Room",
    image: "/images/room-forest-retreat.jpg",
    imageAlt:
      "Representative Forest Retreat Room with warm wood wall panelling, king bed, and glass doors to greenery",
    gallery: [
      {
        src: "/images/room-forest-retreat.jpg",
        alt: "Forest Retreat Room warm timber walls, pendant lamp, and greenery outside glass doors",
      },
      {
        src: "/images/room-forest-wood.jpg",
        alt: "Forest Retreat Room serene bedside reading lamp and soft linen pillows",
      },
      {
        src: "/images/intro-stay.jpg",
        alt: "Representative timber cabins nestled among tall forest trees",
      },
    ],
    amenities: [
      "Nature-inspired interiors",
      "Peaceful surroundings",
      "Comfortable king-size bed",
      "Private sitting area",
      "Fresh linen & towels",
    ],
    highlights: [
      "Quiet setting ideal for restful sleep",
      "Private sitting corner for reading or planning day trips",
      "Balanced blend of natural wood and modern comfort",
    ],
    featuredEditorialTag: "Woodland Calm",
  },
  {
    id: "cozy-valley-room",
    slug: "cozy-valley-room",
    name: "Cozy Valley Room",
    category: "comfort",
    categoryLabel: "Comfort",
    collectionTitle: "Comfort Collection",
    shortDescription:
      "Warm, welcoming interiors with characterful textures, essential amenities, and a relaxing atmosphere tailored for easy Munnar getaways.",
    fullDescription:
      "Proof that memorable stays in Munnar remain accessible. The Cozy Valley Room brings together warm earthy finishes, a restful bed, and thoughtfully curated essentials so travellers can spend more time exploring the Western Ghats and return to genuine comfort.",
    pricePerNight: 2499,
    maxOccupancy: 2,
    bedConfiguration: "1 Queen-Size Bed",
    roomSizeNote: "Cosy Double Layout",
    image: "/images/room-cozy-valley.jpg",
    imageAlt:
      "Representative Cozy Valley Room with warm brick accent wall, timber headboard, and soft throw blanket",
    gallery: [
      {
        src: "/images/room-cozy-valley.jpg",
        alt: "Cozy Valley Room warm textured walls, timber flooring, and inviting bed",
      },
      {
        src: "/images/collection-comfort.jpg",
        alt: "Cozy Valley Room warm timber ceiling and natural daylight",
      },
    ],
    amenities: [
      "Comfortable interiors",
      "Essential amenities",
      "Relaxing atmosphere",
      "Warm lighting",
      "Private bathroom",
    ],
    highlights: [
      "Inviting textures with thoughtful storage",
      "Great value for couples and weekend travellers",
      "Calm, uncluttered layout for unwinding after treks",
    ],
    featuredEditorialTag: "Traveller Favourite",
  },
  {
    id: "standard-comfort-room",
    slug: "standard-comfort-room",
    name: "Standard Comfort Room",
    category: "comfort",
    categoryLabel: "Comfort",
    collectionTitle: "Comfort Collection",
    shortDescription:
      "Clean, modern sage-toned interiors with crisp comfortable bedding and essential facilities for smart, comfortable stays in Munnar.",
    fullDescription:
      "Crafted for practical travellers who refuse to compromise on cleanliness or aesthetic warmth. The Standard Comfort Room features calming sage-green wall panelling, soft pendant lighting, comfortable bedding, and all essential facilities at an approachable nightly estimate.",
    pricePerNight: 1799,
    maxOccupancy: 2,
    bedConfiguration: "1 Queen-Size Bed",
    roomSizeNote: "Smart Comfort Layout",
    image: "/images/room-standard-comfort.jpg",
    imageAlt:
      "Representative Standard Comfort Room with sage-toned panelled wall, warm globe pendant lamps, and crisp bedding",
    gallery: [
      {
        src: "/images/room-standard-comfort.jpg",
        alt: "Standard Comfort Room modern sage-walled bedroom with glowing bedside pendants",
      },
      {
        src: "/images/room-valley-cottage.jpg",
        alt: "Standard Comfort Room warm wood details and courtyard garden view",
      },
    ],
    amenities: [
      "Clean and modern interiors",
      "Comfortable bedding",
      "Essential facilities",
      "Soft reading lights",
      "Attached washroom",
    ],
    highlights: [
      "Clean, contemporary design at a budget-friendly rate",
      "Ideal base for backpackers, solo guests, and couples",
      "Consistent quality without unnecessary extras",
    ],
    featuredEditorialTag: "Smart Value",
  },
];

export function getRoomBySlug(slug: string): RoomOption | undefined {
  return roomsData.find((room) => room.slug === slug);
}

export function getRoomsByCategory(category: RoomCategoryKey): RoomOption[] {
  return roomsData.filter((room) => room.category === category);
}
