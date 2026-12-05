import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import PageHero from "@/components/PageHero";
import HomeDynamicContent from "@/components/HomeDynamicContent";

export const metadata: Metadata = {
  title: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
  description:
    "Book the best desert safari Dubai, Abu Dhabi, and Ras Al Khaimah tours with Prime Desert Safari. Compare morning and evening desert safari, dune buggy rides, quad bike adventures, and private desert safari camps with clear inclusions, pricing, and hotel pickup. Free cancellation, best price guarantee, and instant confirmation.",
  alternates: { canonical: "https://www.primedesertsafari.com/" },
  openGraph: {
    title: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
    description:
      "Book the best desert safari Dubai, Abu Dhabi, and Ras Al Khaimah tours with Prime Desert Safari. Clear inclusions, pricing, hotel pickup, free cancellation, and instant confirmation.",
    type: "website",
    url: "https://www.primedesertsafari.com/",
    siteName: "Prime Desert Safari",
    images: [{ url: "https://www.primedesertsafari.com/Prime-Desert-Logo.png", alt: "Prime Desert Safari", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
    description:
      "Book the best desert safari Dubai, Abu Dhabi, and Ras Al Khaimah tours with Prime Desert Safari. Clear inclusions, pricing, hotel pickup, free cancellation, and instant confirmation.",
    images: ["https://www.primedesertsafari.com/Prime-Desert-Logo.png"],
  },
  robots: { index: true, follow: true },
};

async function getHeroSlide() {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("title,description,image_url")
    .eq("status", "Active")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true })
    .limit(1)
    .single();
  
  if (!error && data) {
    return {
      img: data.image_url,
      title: data.title || "",
      desc: data.description || "",
    };
  }
  return null;
}

const html = fs.readFileSync(path.join(process.cwd(), "public", "primedesertsafari.html"), "utf8");
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const inlineStyle = (styleMatch?.[1] ?? "")
  .replace(/\.arrows\s*\{[\s\S]*?\}/g, ".arrows{display:flex;gap:8px;align-items:center;}")
  .replace(/\.arrow-btn\s*\{[\s\S]*?\}/g, ".arrow-btn,button.arrow-btn,div.arrow-btn,.slider-section-actions button,.arrows>div,.arrows>button{box-sizing:border-box!important;appearance:none!important;-webkit-appearance:none!important;width:30px!important;min-width:30px!important;max-width:30px!important;height:30px!important;min-height:30px!important;max-height:30px!important;border-radius:50%!important;border:0!important;background:#2563eb!important;background-color:#2563eb!important;color:#fff!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;padding:0!important;margin:0!important;flex:0 0 30px!important;overflow:hidden!important;font-size:11px!important;}")
  .replace(/\.arrow-btn:hover\s*\{[\s\S]*?\}/g, ".arrow-btn:hover,.slider-section-actions button:hover{background:#1d4ed8!important;color:#fff!important;}")
  .replace(/\.arrow-btn\s+i[^{]*\{[\s\S]*?\}/g, ".arrow-btn i,.arrow-btn svg,.slider-section-actions button i{color:#fff!important;font-size:11px!important;}")
  + `@media (max-width:768px){.arrow-btn,.arrow-btn.section-arrow,button.arrow-btn,button.section-arrow,.arrows,.arrows .arrow-btn,.arrows>div,.arrows>button,.section-header .arrows,.section-header .arrows .arrow-btn,.slider-section-actions .arrow-btn,.slider-section-actions button,.section-head-actions .arrow-btn,.section-head-actions button,.section-arrow{display:none!important;visibility:hidden!important;width:0!important;min-width:0!important;height:0!important;overflow:hidden!important}.section-header>a,.slider-view-all,.section-view-all-top{display:none!important}.section-header h2,.slider-section-title{font-size:18px!important;line-height:1.25!important}.view-all-container,.section-view-all-bottom{display:flex!important;justify-content:center;margin-top:14px!important;padding:0 16px!important}.view-all-container .btn-view-all,.view-all-container button.btn-view-all,.section-view-all-bottom .btn-view-all,.section-view-all-bottom a.btn-view-all{display:block!important;width:100%!important;max-width:100%!important;text-align:center!important;box-sizing:border-box!important}}`;
const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? "";
const hEnd = body.indexOf("</header>") + 9;
const fStart = body.indexOf("<!-- Footer -->");
const main = body.slice(hEnd, fStart);
const processedMain = main
  .replace(/<!-- Hero Section -->[\s\S]*?<!-- Desert Safaris Section -->/, "<!-- Desert Safaris Section -->")
  .replace(/<!-- Desert Safaris Section -->[\s\S]*?<!-- Circular Experiences Section -->/, "<!-- Circular Experiences Section -->")
  .replace(/<!-- Circular Experiences Section -->[\s\S]*?<!-- Split Banners Section -->/, "<!-- Split Banners Section -->")
  .replace(/<!-- Top City Tours Section -->[\s\S]*?<!-- Desert Safari Experiences Banner -->/, "<!-- Desert Safari Experiences Banner -->")
  .replace(/<!-- Your Prime Desert Safari Moments \(Gallery\) -->[\s\S]*$/, "")
  .replace(/https:\/\/ik\.imagekit\.io\/piwakgkp8\/[^"'\s)]+/g, (m) => `/api/img?src=${encodeURIComponent(m)}`);

export default async function Home() {
  const slide = await getHeroSlide();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Prime Desert Safari",
    description: "Desert safari Dubai, Abu Dhabi, and Ras Al Khaimah tour operator. Book morning and evening desert safari, dune buggy, quad bike, and private desert safari camps with hotel pickup, BBQ dinner, and live entertainment.",
    url: "https://www.primedesertsafari.com",
    logo: "https://www.primedesertsafari.com/Prime-Desert-Logo.png",
    telephone: "+971 50 133 2442",
    email: "bookings@primedesertsafari.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE"
    },
    sameAs: ["https://www.primedesertsafari.com"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Prime Desert Safari",
            url: "https://www.primedesertsafari.com",
            description: "Book desert safari Dubai, Abu Dhabi and Ras Al Khaimah tours — morning and evening desert safari, private and luxury desert safari camps, dune buggy and quad bike adventures.",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://www.primedesertsafari.com/search?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <style dangerouslySetInnerHTML={{ __html: inlineStyle }} />
      <div className="home-sections">
      {slide ? (
        <PageHero
          src={slide.img}
          alt={slide.title || "Hero slide"}
        />
      ) : (
        <section style={{ position: "relative", width: "100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "#0f172a" }} />
          <div style={{ position: "relative", zIndex: 1, maxWidth: "1400px", margin: "0 auto", padding: "80px 24px" }} />
        </section>
      )}
      <HomeDynamicContent />
      <div dangerouslySetInnerHTML={{ __html: processedMain }} />
      <section className="container" style={{ padding: "8px 0 56px" }} aria-label="Desert safari tours and experiences">
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, margin: "0 0 10px", color: "#1e293b" }}>Desert Safari Tours &amp; Experiences</h2>
        <p style={{ margin: "0 0 12px", color: "#475569", lineHeight: 1.6, fontSize: "15px" }}>
          Explore the full range of desert safari tours across the UAE — morning desert safari, evening desert safari, private desert safari camps, dune buggy and quad bike desert safari adventures in Dubai, Abu Dhabi and Ras Al Khaimah, with hotel pickup, BBQ dinner and live entertainment.
        </p>
        <p style={{ margin: "0 0 18px", color: "#475569", lineHeight: 1.6, fontSize: "15px" }}>
          Every desert safari Dubai package is designed for comfort and value, with return hotel pickup from anywhere in the city, dune bashing in a 4x4, camel rides, sandboarding and a BBQ dinner under the stars. Choose a morning desert safari for cooler weather and sunrise views, an evening desert safari for sunset and live shows, or a private and luxury desert safari for a more exclusive experience. Compare inclusions, prices and cancellation policies before you book, and get instant confirmation with free cancellation on most tours.
        </p>

        <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 8px", color: "#1e293b" }}>Desert Safari Dubai</h3>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", listStyle: "none", padding: 0, margin: "0 0 18px", fontSize: "15px", lineHeight: 1.8 }}>
          <li><Link href="/category/desert-adventures?location=Dubai">Morning desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Evening desert safari Dubai price</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Private desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Luxury desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Overnight desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Dune buggy desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Quad bike desert safari Dubai</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Desert safari Dubai with BBQ dinner</Link></li>
          <li><Link href="/category/desert-adventures?location=Dubai">Cheap desert safari Dubai</Link></li>
        </ul>

        <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 8px", color: "#1e293b" }}>Desert Safari Abu Dhabi</h3>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", listStyle: "none", padding: 0, margin: "0 0 18px", fontSize: "15px", lineHeight: 1.8 }}>
          <li><Link href="/category/desert-adventures?location=Abu%20Dhabi">Desert safari Abu Dhabi price</Link></li>
          <li><Link href="/category/desert-adventures?location=Abu%20Dhabi">Evening desert safari Abu Dhabi</Link></li>
        </ul>

        <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 8px", color: "#1e293b" }}>Desert Safari Ras Al Khaimah</h3>
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", listStyle: "none", padding: 0, margin: "0 0 18px", fontSize: "15px", lineHeight: 1.8 }}>
          <li><Link href="/category/desert-adventures?location=Ras%20Al%20Khaimah">Desert safari Ras Al Khaimah</Link></li>
          <li><Link href="/category/desert-adventures?location=Ras%20Al%20Khaimah">Morning desert safari Ras Al Khaimah</Link></li>
        </ul>

        <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", listStyle: "none", padding: 0, margin: 0, fontSize: "15px", lineHeight: 1.8 }}>
          <li><Link href="/tours">All desert safari tours</Link></li>
          <li><Link href="/trending-attractions">Trending desert safari experiences</Link></li>
        </ul>
      </section>
      </div>
    </>
  );
}
