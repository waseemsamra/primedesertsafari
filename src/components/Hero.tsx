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
      <div style={{ padding: "0 10%", marginBottom: 0 }}>
        <div style={{ height: 500, borderRadius: 20, overflow: "hidden", background: "#0f172a" }} />
      </div>
    );
  }

  return (
    <div style={{ padding: "0 10%", marginBottom: 0 }}>
      <div style={{ position: "relative", height: 500, borderRadius: 20, overflow: "hidden" }}>
        <Image
          src={s.img}
          alt={s.title || "Hero slide"}
          width={1200}
          height={500}
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 20 }}
        />
        <div className="sr-only" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center", color: "#fff", width: "80%" }}>
          {s.title && <h1>{s.title}</h1>}
          {s.desc && <p>{s.desc}</p>}
        </div>
        <style jsx>{`
          @media (max-width: 768px) {
            div[style*="height: 500"] { height: 300px; }
          }
        `}</style>
      </div>
    </div>
  );
}