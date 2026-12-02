import { Metadata } from "next";
import TourCard from "@/components/TourCard";
import SignedImageServer from "@/components/SignedImageServer";
import { getAllTours } from "@/lib/tours-server";

const baseUrl = "https://www.primedesertsafari.com";

const heroImages: Record<string, string> = {
  "desert-adventures": "https://ik.imagekit.io/piwakgkp8/UAE_Desert_Adventures_Await_Om684eaXx.png?updatedAt=1794172190357",
  attractions: "https://ik.imagekit.io/piwakgkp8/Dubai_at_Golden_Hour__Iconic_Attractions_6kvriTNqY.png",
  "city-tours": "https://ik.imagekit.io/piwakgkp8/Dubai_City_Tour__Discover_Iconic_Dubai_J6W-SdcNW.png",
  "cruise-and-boat-tours": "https://ik.imagekit.io/piwakgkp8/Dubai_Sunset_Cruise_Adventures_zN0Ffc5l7.png",
  "waterparks-and-theme-parks": "https://ik.imagekit.io/piwakgkp8/UAE_Waterparks_and_Theme_Parks_tMC9Dp_WA.png",
  transport: "https://ik.imagekit.io/piwakgkp8/Dubai_Transport_Services_Banner_WUZ7IvyA1.png",
};
const defaultHero = "https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=1600&auto=format&fit=crop";

const TITLE_MAP: Record<string, string> = {
  "desert-adventures": "Desert Adventures",
  attractions: "Attractions",
  "city-tours": "City Tours",
  "cruise-and-boat-tours": "Cruise and Boat Tours",
  "waterparks-and-theme-parks": "Waterparks & Theme Parks",
  transport: "Transport",
};

const DESCRIPTION_MAP: Record<string, string> = {
  "desert-adventures": "Explore the best desert safaris in Dubai, Abu Dhabi & Ras Al Khaimah. Dune bashing, camel rides, BBQ dinner & more. Book now!",
  attractions: "Discover top attractions in Dubai & UAE. Theme parks, observation decks, museums & cultural experiences. Best prices guaranteed.",
  "city-tours": "Join guided city tours across Dubai, Abu Dhabi & Sharjah. Explore landmarks, heritage sites & modern marvels with expert guides.",
  "cruise-and-boat-tours": "Enjoy dinner cruises, yacht charters & boat tours in Dubai Marina, Creek & Abu Dhabi. Sunset views, live entertainment & dining.",
  "waterparks-and-theme-parks": "Visit UAE's best waterparks & theme parks: Aquaventure, Wild Wadi, Ferrari World, Warner Bros & more. Book tickets online.",
  transport: "Reliable airport transfers, private car hire & transport services across Dubai & UAE. Comfortable vehicles, professional drivers.",
};

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const rawSlug = decodeURIComponent(slug);
  const s = rawSlug.toLowerCase() === "desert-safaris" ? "desert-adventures" : rawSlug.toLowerCase();
  const title = TITLE_MAP[s] || rawSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const description = DESCRIPTION_MAP[s] || `Browse ${title} tours and experiences in Dubai, Abu Dhabi & UAE with Prime Desert Safari.`;
  const canonicalUrl = `${baseUrl}/category/${s}`;

  return {
    title: `${title} | Prime Desert Safari`,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${title} | Prime Desert Safari`,
      description,
      url: canonicalUrl,
      siteName: "Prime Desert Safari",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} | Prime Desert Safari`, description },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ location?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const rawSlug = decodeURIComponent(slug);
  const s = rawSlug.toLowerCase() === "desert-safaris" ? "desert-adventures" : rawSlug.toLowerCase();
  const locationFilter = sp.location;

  const title =
    TITLE_MAP[s] || rawSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const rows = await getAllTours(200);

  let filtered = rows.filter((t) => {
    const cat = String(t.category || "").toLowerCase();
    const catSlug = slugify(cat);
    if (s === "desert-adventures") return cat.includes("desert") || catSlug.includes("desert");
    if (s === "waterparks-and-theme-parks")
      return cat.includes("water") || cat.includes("theme") || catSlug.includes("waterpark");
    if (s === "cruise-and-boat-tours") return cat.includes("cruise") || cat.includes("boat");
    return catSlug === s || cat.includes(s.replace(/-/g, " ")) || slugify(title).toLowerCase() === catSlug;
  });
  if (filtered.length === 0) {
    filtered = rows.filter((t) => String(t.category || "").toLowerCase().includes(s.replace(/-/g, " ")));
  }
  if (locationFilter) {
    const loc = locationFilter.toLowerCase();
    filtered = filtered.filter((t) => String(t.location || "").toLowerCase() === loc);
  }

  const hero = heroImages[s] || defaultHero;
  const heroFit = s === "desert-adventures" ? "cover" : "contain";

  return (
    <main>
      <section
        className="container"
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 20,
          marginTop: 20,
          background: "#fff",
          height: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
        }}
      >
        <SignedImageServer
          src={hero}
          alt={title}
          width={1300}
          height={420}
          sizes="(max-width: 768px) 100vw, 1300px"
          style={{ objectFit: heroFit, width: "100%", height: heroFit === "cover" ? "100%" : "auto", objectPosition: "center", display: "block" }}
        />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6, color: "#fff", padding: 20, textAlign: "center" }}>
          <h1 style={{ fontSize: 36, fontWeight: 700, margin: 0, textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>{title}</h1>
          <p style={{ margin: 0, opacity: 0.95, textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}>{filtered.length} tours available</p>
        </div>
      </section>
      <div className="container" style={{ padding: "40px 20px" }}>
        {filtered.length === 0 ? (
          <div style={{ color: "#64748b" }}>
            No tours found for this category{locationFilter ? ` in ${locationFilter}` : ""}.
          </div>
        ) : (
          <div className="category-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {filtered.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}