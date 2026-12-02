import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTour, getRelatedTours } from "@/lib/tours-server";

const placeholder =
  "https://images.unsplash.com/photo-1547234935-80c7145ec969?q=80&w=1200&auto=format&fit=crop";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const tour = await getTour(id);
  if (!tour) return { title: "Tour Not Found" };

  const description = tour.short_description || tour.full_description || `Book ${tour.title} with Prime Desert Safari. Desert safari and tour experiences across the UAE.`;
  const image = tour.image_url || placeholder;
  const canonicalUrl = `https://www.primedesertsafari.com/tour/${tour.slug || tour.id}`;

  return {
    title: `${tour.title} | Prime Desert Safari`,
    description: description.slice(0, 160),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${tour.title} | Prime Desert Safari`,
      description: description.slice(0, 160),
      url: canonicalUrl,
      siteName: "Prime Desert Safari",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: tour.title || "Tour",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tour.title} | Prime Desert Safari`,
      description: description.slice(0, 160),
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tour = await getTour(id);
  if (!tour) notFound();
  const related = await getRelatedTours(tour.id, 4);

  // Import client component dynamically to reduce initial bundle
  const { default: TourDetailClient } = await import("./TourDetailClient");

  return (
    <TourDetailClient
      tour={tour}
      related={related}
    />
  );
}