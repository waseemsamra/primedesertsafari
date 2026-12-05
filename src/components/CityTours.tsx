"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import TourCard from "@/components/TourCard";

export default function CityTours() {
  const [tours, setTours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (d: number) => ref.current?.scrollBy({ left: d, behavior: "smooth" });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await supabase
          .from("tours")
          .select("*")
          .eq("status", "Active")
          .ilike("category", "%city%")
          .order("views", { ascending: false, nullsFirst: false })
          .order("id", { ascending: false })
          .limit(10);
        let data = res.data;
        if (res.error || !data) {
          const r = await supabase
            .from("tours")
            .select("*")
            .eq("status", "Active")
            .ilike("category", "%city%")
            .order("id", { ascending: false })
            .limit(10);
          data = r.data;
        }
        if (cancelled) return;
        setTours((data ?? []) as any[]);
      } catch {
        setTours([]);
      } finally {
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <section className="container" style={{ marginTop: 40 }}>
        <div className="section-header" style={{ marginBottom: 12 }}>
          <div><h2 className="slider-section-title">Top City Tours</h2></div>
        </div>
        <div style={{ color: "#64748b", padding: "20px 0" }}>Loading city tours...</div>
      </section>
    );
  }

  if (tours.length === 0) {
    return null;
  }

  return (
    <section className="container" style={{ marginTop: 40 }}>
      <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 12 }}>
        <h2 className="slider-section-title">Top City Tours</h2>
        <div className="slider-section-actions section-head-actions" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/category/city-tours" className="slider-view-all section-view-all-top">View All City Tours</Link>
          <button type="button" className="arrow-btn section-arrow" onClick={() => scroll(-320)} aria-label="Scroll left"><i className="fas fa-chevron-left"></i></button>
          <button type="button" className="arrow-btn section-arrow" onClick={() => scroll(320)} aria-label="Scroll right"><i className="fas fa-chevron-right"></i></button>
        </div>
      </div>
      <div ref={ref} style={{ display: "flex", gap: 16, overflowX: "auto", padding: "12px 0", scrollBehavior: "smooth", scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {tours.map((t) => (
          <div key={t.id} style={{ flex: "0 0 25%", minWidth: 260 }}>
            <TourCard tour={t} />
          </div>
        ))}
      </div>
    </section>
  );
}
