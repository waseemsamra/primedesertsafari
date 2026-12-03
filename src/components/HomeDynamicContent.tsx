"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useRef } from "react";

// Only load Hero immediately - everything else lazy loads on visibility
const ToursSlider = dynamic(() => import("@/components/ToursSlider"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 20 }} /> });
const MomentsGallery = dynamic(() => import("@/components/MomentsGallery"), { ssr: false, loading: () => <div className="container moments-gallery-section" style={{ marginTop: 20, minHeight: 80 }} /> });
const OurExperiences = dynamic(() => import("@/components/OurExperiences"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 20 }} /> });
const CityTours = dynamic(() => import("@/components/CityTours"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 20 }} /> });
const HomeFaq = dynamic(() => import("@/components/HomeFaq"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 20 }} /> });

function LazyComponent({ children, threshold = 0.1 }: { children: React.ReactNode; threshold?: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "100px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  // Reserve space to prevent CLS - smaller on mobile
  return <div ref={ref} style={{ minHeight: 100 }}>{visible && children}</div>;
}

export default function HomeDynamicContent() {
  return (
    <>
      <section className="container" style={{ marginTop: 20 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 8px', color: '#1e293b' }}>Desert Safari Dubai & UAE Tours | Prime Desert Safari</h1>
        <p style={{ margin: 0, color: '#475569', lineHeight: 1.6, fontSize: '15px' }}>
          Book the best desert safari Dubai, desert safari Abu Dhabi, and desert safari Ras Al Khaimah tours with Prime Desert Safari. Compare morning and evening desert safari, dune buggy rides, quad bike adventures, and private desert safari camps with clear inclusions, pricing, and hotel pickup. Free cancellation, best price guarantee, and instant confirmation.
        </p>
      </section>
      
      {/* MomentsGallery first - Top Desert Safari Experiences in UAE */}
      <LazyComponent>
        <MomentsGallery title="Top Desert Safari Experiences in UAE" />
      </LazyComponent>

      {/* First slider loads immediately (above fold) - limit 10, desktop shows 4 at a time */}
      <ToursSlider title="Best Desert Safari Dubai Tours" location="Dubai" category="desert" viewAllHref="/category/desert-adventures?location=Dubai" limit={10} />
      
      {/* Everything else lazy loads when scrolled into view */}
      <LazyComponent>
        <ToursSlider title="Desert Safari Abu Dhabi Tours" location="Abu Dhabi" category="desert" viewAllHref="/category/desert-adventures?location=Abu%20Dhabi" />
      </LazyComponent>
      <LazyComponent>
        <ToursSlider title="Desert Safari Ras Al Khaimah Tours" location="Ras Al Khaimah" category="desert" viewAllHref="/category/desert-adventures?location=Ras%20Al%20Khaimah" />
      </LazyComponent>
      <LazyComponent>
        <OurExperiences />
      </LazyComponent>
      <LazyComponent>
        <CityTours />
      </LazyComponent>
      <LazyComponent>
        <HomeFaq />
      </LazyComponent>
    </>
  );
}