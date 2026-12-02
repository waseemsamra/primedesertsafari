"use client";

import dynamic from "next/dynamic";
import TourCard from "@/components/TourCard";

const TourCardDynamic = dynamic(() => import("@/components/TourCard"), { ssr: false, loading: () => <div style={{ aspectRatio: "4/3", borderRadius: 12, background: "#f1f5f9" }} /> });

interface TourCardListProps {
  tours: any[];
}

export default function TourCardList({ tours }: TourCardListProps) {
  return (
    <div className="category-cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
      {tours.map((t) => (
        <TourCardDynamic key={t.id} tour={t} />
      ))}
    </div>
  );
}