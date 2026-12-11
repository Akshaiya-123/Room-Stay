import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRoomBySlug, roomsData } from "@/data/rooms";
import { siteConfig } from "@/data/site-config";
import { RoomDetails } from "@/components/RoomDetails";

interface RoomPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return roomsData.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({
  params,
}: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    return {
      title: `Room Not Found | ${siteConfig.brandName}`,
    };
  }

  const title = `${room.name} | ${room.collectionTitle} in Munnar — ${siteConfig.brandName}`;
  const description = `${room.shortDescription} Illustrative demo estimate ₹${room.pricePerNight.toLocaleString(
    "en-IN"
  )} per night for up to ${room.maxOccupancy} guests in Munnar, Kerala.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.siteUrl}/rooms/${room.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.siteUrl}/rooms/${room.slug}`,
      images: [
        {
          url: room.image,
          alt: room.imageAlt,
        },
      ],
      type: "website",
    },
  };
}

export default async function RoomDetailPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Explore Stays",
        item: `${siteConfig.siteUrl}/#stays`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: room.name,
        item: `${siteConfig.siteUrl}/rooms/${room.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <RoomDetails room={room} />
    </>
  );
}
