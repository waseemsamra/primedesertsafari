import { supabase } from "@/lib/supabase";
import Image from "next/image";

async function getHeroSlide(): Promise<{ img: string; title: string; desc: string } | null> {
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

export default async function Hero() {
  const s = await getHeroSlide();

  if (!s) {
    return (
      <section className="container hero-section">
        <section className="hero" style={{ background: "#0f172a" }} />
      </section>
    );
  }

  return (
    <section className="container hero-section">
      <section className="hero">
        <Image
          src={s.img}
          alt={s.title || "Hero slide"}
          width={1200}
          height={400}
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
        />
      </section>
    </section>
  );
}