import { Metadata } from "next";
import { getAllTours } from "@/lib/tours-server";
import TourCard from "@/components/TourCard";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Trending Attractions | Prime Desert Safari",
  description: "Most booked desert safaris, city tours, water parks and attractions across Dubai, Abu Dhabi & Ras Al Khaimah. See what's popular and book with confidence.",
  alternates: { canonical: "https://www.primedesertsafari.com/trending-attractions" },
  openGraph: {
    title: "Trending Attractions | Prime Desert Safari",
    description: "Most booked desert safaris, city tours, water parks and attractions across Dubai, Abu Dhabi & Ras Al Khaimah.",
    url: "https://www.primedesertsafari.com/trending-attractions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trending Attractions | Prime Desert Safari",
    description: "Most booked desert safaris, city tours, water parks and attractions across Dubai, Abu Dhabi & Ras Al Khaimah.",
  },
  robots: { index: true, follow: true },
};

const heroImage = "https://ik.imagekit.io/piwakgkp8/Dubai_at_Golden_Hour__Iconic_Attractions_6kvriTNqY.png";

async function getTrendingTours() {
  const { getTrendingTours: getTrending } = await import("@/lib/tours-server");
  return getTrending(50);
}

export default async function TrendingAttractionsPage() {
  const tours = await getTrendingTours();

  return (
    <main>
      <PageHero
        src={heroImage}
        alt="Trending Attractions Dubai"
        desktopHeight={340}
        mobileHeight={260}
      />
      <div className="container" style={{ padding: "20px 20px" }}>
        {tours.length === 0 ? (
          <div style={{ color: "#64748b", padding: 40 }}>No trending attractions found.</div>
        ) : (
          <>
            <div style={{ marginBottom: 24, fontSize: 14, color: "#64748b" }}>{tours.length} trending attraction{(tours.length !== 1 ? "s" : "")}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
              {tours.map((t) => <TourCard key={t.id} tour={t} />)}
            </div>
          </>
        )}
      </div>
    </main>
  );
}