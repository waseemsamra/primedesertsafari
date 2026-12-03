"use client";
import Link from "next/link";
import Image from "next/image";

export type TourCardTour = {
  id: number | string;
  title?: string | null;
  slug?: string | null;
  category?: string | null;
  location?: string | null;
  price?: number | string | null;
  duration?: string | null;
  rating?: string | null;
  status?: string | null;
  badge?: string | null;
  image_url?: string | null;
  gallery?: unknown;
  is_trending?: boolean | null;
  short_description?: string | null;
  reviews?: number | null;
  [key: string]: unknown;
};

export default function TourCard({ tour }: { tour: TourCardTour }) {
  const img =
    tour.image_url ||
    "https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop";
  const href = `/tour/${tour.slug || tour.id}`;
  return (
    <Link href={href} className="tour-card-link" style={{ textDecoration: "none", color: "inherit" }}>
      <div className="tour-card">
        <div className="tour-card-img-wrapper" style={{ position: "relative", width: "100%", aspectRatio: "4/3", overflow: "hidden", borderRadius: "12px 12px 0 0" }}>
          <Image
            src={img}
            alt={tour.title || "Tour"}
            width={400}
            height={300}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="tour-card-img"
            style={{ objectFit: "cover", transition: "transform 0.3s ease" }}
            loading="lazy"
          />
        </div>
        <div className="tour-card-body">
          <div className="tour-card-category">{tour.category || "Tour"}</div>
          <div className="tour-card-title" title={tour.title || undefined}>{tour.title}</div>
          {tour.short_description && (
            <div className="tour-card-desc" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {tour.short_description}
            </div>
          )}
          <div className="tour-card-meta">{tour.duration || "\u00A0"}</div>
          <div className="tour-card-footer">
            <div className="tour-card-review" style={{ color: "var(--primary-yellow)", fontSize: 13, gap: 4 }}>
              <i className="fas fa-star" /> <span>{tour.rating ?? "0"}</span> <span style={{ color: "var(--text-light)" }}>({Number(tour.reviews || 0).toLocaleString()})</span>
            </div>
            <div className="tour-card-price" style={{ marginLeft: "auto" }}>AED {tour.price ?? "—"}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
