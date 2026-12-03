import { Metadata } from "next";
import { Suspense } from "react";
import { getAllTours } from "@/lib/tours-server";
import Image from "next/image";
import TourFilters from "@/components/TourFilters";
import TourCard from "@/components/TourCard";

export const metadata: Metadata = {
  title: "All Tours | Prime Desert Safari",
  description: "Browse all desert safaris, city tours, water parks, attractions, cruises and transport services across Dubai, Abu Dhabi & Ras Al Khaimah. Filter by category, location, and price.",
  alternates: { canonical: "https://www.primedesertsafari.com/tours" },
  openGraph: {
    title: "All Tours | Prime Desert Safari",
    description: "Browse all desert safaris, city tours, water parks, attractions, cruises and transport services across Dubai, Abu Dhabi & Ras Al Khaimah.",
    url: "https://www.primedesertsafari.com/tours",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Tours | Prime Desert Safari",
    description: "Browse all desert safaris, city tours, water parks, attractions, cruises and transport services.",
  },
  robots: { index: true, follow: true },
};

const heroImage = "https://ik.imagekit.io/traveldxb/hero_images/c893b1b8-2d29-4d87-88b2-65dc5e9e3457-aquaventure.png?updatedAt=1786793781174";

async function getToursData() {
  const [tours, categories, locations] = await Promise.all([
    getAllTours(200),
    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/categories?select=name&order=name`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}` },
      next: { revalidate: 3600 },
    }).then(r => r.ok ? r.json() : []).catch(() => []),
    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/locations?select=name&order=name`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}` },
      next: { revalidate: 3600 },
    }).then(r => r.ok ? r.json() : []).catch(() => []),
  ]);

  const categoryNames = categories.map((c: any) => c.name).filter(Boolean);
  const locationNames = locations.map((l: any) => l.name).filter(Boolean);

  return {
    tours,
    categories: categoryNames.length ? categoryNames : Array.from(new Set(tours.map(t => t.category).filter(Boolean))).sort(),
    locations: locationNames.length ? locationNames : Array.from(new Set(tours.map(t => t.location).filter(Boolean))).sort(),
  };
}

export default async function ToursPage() {
  const { tours, categories, locations } = await getToursData();

  return (
    <main>
      <section className="container" style={{ position: "relative", height: 320, overflow: "hidden", borderRadius: 20, marginTop: 20, background: "#fff", marginBottom: 40 }}>
        <Image
          src={heroImage}
          alt="All Tours"
          width={1200}
          height={320}
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          style={{ objectFit: "cover", width: "100%", height: "auto", borderRadius: 20 }}
        />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6, color: "#fff", padding: 20, textAlign: "center" }}>
          <h1 style={{ fontSize: 36, fontWeight: 700, margin: 0 }}>All Tours</h1>
          <p style={{ margin: 0, opacity: 0.95 }}>Find the perfect desert safari and experience across the UAE.</p>
        </div>
      </section>

      <section className="container" style={{ padding: "24px 20px 0" }}>
        <Suspense fallback={<div style={{ padding: "20px 0", color: "#64748b" }}>Loading filters...</div>}>
          <TourFilters
            initialTours={tours}
            categories={categories}
            locations={locations}
          />
        </Suspense>
        <div style={{ marginTop: 12, color: "#64748b", fontSize: 14 }} id="tours-count">
          {tours.length} tours found
        </div>
      </section>

      <div className="container" style={{ padding: "20px 20px 40px" }}>
        <div className="tours-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {tours.map((t) => <TourCard key={t.id} tour={t} />)}
        </div>
      </div>
    </main>
  );
}