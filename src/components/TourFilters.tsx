"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

type Tour = any;

interface TourFiltersProps {
  initialTours: Tour[];
  categories: string[];
  locations: string[];
}

export default function TourFilters({ initialTours, categories, locations }: TourFiltersProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [price, setPrice] = useState(searchParams.get("price") || "");

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (category) params.set("category", category); else params.delete("category");
    if (location) params.set("location", location); else params.delete("location");
    if (price) params.set("price", price); else params.delete("price");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [category, location, price, router, pathname, searchParams]);

  const filtered = useMemo(() => {
    return initialTours.filter((t) => {
      if (category && String(t.category || "").toLowerCase() !== category.toLowerCase()) return false;
      if (location && String(t.location || "").toLowerCase() !== location.toLowerCase()) return false;
      const p = Number(t.price);
      if (price && Number.isFinite(p)) {
        if (price === "0-200" && !(p >= 0 && p <= 200)) return false;
        if (price === "200-500" && !(p > 200 && p <= 500)) return false;
        if (price === "500-1000" && !(p > 500 && p <= 1000)) return false;
        if (price === "1000+" && !(p > 1000)) return false;
      } else if (price && !Number.isFinite(p)) {
        return false;
      }
      return true;
    });
  }, [initialTours, category, location, price]);

  const clear = () => { setCategory(""); setLocation(""); setPrice(""); };

  return (
    <>
      <div className="tours-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: 14, boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, background: "#fff" }}>
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Location</label>
          <select value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, background: "#fff" }}>
            <option value="">All Locations</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Price (AED)</label>
          <select value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, background: "#fff" }}>
            <option value="">Any Price</option>
            <option value="0-200">0 - 200</option>
            <option value="200-500">200 - 500</option>
            <option value="500-1000">500 - 1000</option>
            <option value="1000+">1000+</option>
          </select>
        </div>
        <div style={{ display: "flex", alignItems: "end", gap: 8 }}>
          <button type="button" onClick={clear} style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 10, background: "#f8fafc", cursor: "pointer", fontWeight: 600 }}>Clear Filters</button>
        </div>
      </div>
      <div style={{ marginTop: 12, color: "#64748b", fontSize: 14 }} id="tours-count">
        {filtered.length} tour{filtered.length === 1 ? "" : "s"} found
      </div>
    </>
  );
}