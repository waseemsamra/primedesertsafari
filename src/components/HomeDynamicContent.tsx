"use client";

import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false, loading: () => <div className="container"><section className="hero" style={{ minHeight: 320, background: "#0f172a" }} /></div> });
const ToursSlider = dynamic(() => import("@/components/ToursSlider"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 40 }} /> });
const MomentsGallery = dynamic(() => import("@/components/MomentsGallery"), { ssr: false, loading: () => <div className="container moments-gallery-section" style={{ marginTop: 40, minHeight: 160 }} /> });
const OurExperiences = dynamic(() => import("@/components/OurExperiences"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 40 }} /> });
const TrendingAttractions = dynamic(() => import("@/components/TrendingAttractions"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 40 }} /> });
const CityTours = dynamic(() => import("@/components/CityTours"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 40 }} /> });
const HomeFaq = dynamic(() => import("@/components/HomeFaq"), { ssr: false, loading: () => <div className="container" style={{ marginTop: 40 }} /> });
const PrimeMomentsGallery = dynamic(() => import("@/components/PrimeMomentsGallery"), { ssr: false, loading: () => <div className="container prime-moments-section" style={{ marginTop: 40, marginBottom: 10, minHeight: 160 }} /> });

export default function HomeDynamicContent() {
  return (
    <>
      <Hero />
      <section className="container" style={{ marginTop: 60 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 8px', color: '#1e293b' }}>Desert Safari Dubai & UAE Tours | Prime Desert Safari</h1>
        <p style={{ margin: 0, color: '#475569', lineHeight: 1.6, fontSize: '15px' }}>
          Book the best desert safari Dubai, desert safari Abu Dhabi, and desert safari Ras Al Khaimah tours with Prime Desert Safari. Compare morning and evening desert safari, dune buggy rides, quad bike adventures, and private desert safari camps with clear inclusions, pricing, and hotel pickup. Free cancellation, best price guarantee, and instant confirmation.
        </p>
      </section>
      <MomentsGallery title="Top Desert Safari Experiences in UAE" />
      <ToursSlider title="Best Desert Safari Dubai Tours" location="Dubai" category="desert" viewAllHref="/category/desert-adventures?location=Dubai" />
      <ToursSlider title="Desert Safari Abu Dhabi Tours" location="Abu Dhabi" category="desert" viewAllHref="/category/desert-adventures?location=Abu%20Dhabi" />
      <ToursSlider title="Desert Safari Ras Al Khaimah Tours" location="Ras Al Khaimah" category="desert" viewAllHref="/category/desert-adventures?location=Ras%20Al%20Khaimah" />
      <OurExperiences />
      <TrendingAttractions />
      <CityTours />
      <PrimeMomentsGallery />
      <HomeFaq />
    </>
  );
}