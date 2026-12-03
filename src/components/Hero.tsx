import { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import Image from "next/image";

type Slide = { img: string; title: string; desc: string };

async function getHeroSlides(): Promise<Slide[]> {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("title,description,image_url,status,sort_order")
    .eq("status", "Active")
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });
  if (!error && data?.length) {
    return data.map((r: any) => ({
      img: r.image_url,
      title: r.title || "",
      desc: r.description || "",
    }));
  }
  return [];
}

export default async function Hero() {
  const slides = await getHeroSlides();

  if (!slides.length) {
    return (
      <div className="container">
        <section className="hero" style={{ minHeight: 320, background: "#0f172a" }} />
      </div>
    );
  }

  const s = slides[0];
  return (
      <div className="container" style={{ marginBottom: 20 }}>
      <section className="hero" style={{ position: "relative", minHeight: 400 }}>
        <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 400, borderRadius: 20, overflow: "hidden" }}>
          <Image
            src={s.img}
            alt={s.title || "Hero slide"}
            width={1200}
            height={400}
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            style={{ objectFit: "cover", width: "100%", height: "auto", borderRadius: 20 }}
          />
        </div>
        <div className="hero-content">
          {s.title ? <h1>{s.title}</h1> : null}
          {s.desc ? <p>{s.desc}</p> : null}
        </div>
      </section>
    </div>
  );
}