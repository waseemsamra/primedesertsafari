"use client";

import Image from "next/image";

interface HeroProps {
  src: string;
  alt: string;
}

export default function PageHero({ src, alt }: HeroProps) {
  return (
    <section style={{ position: "relative", width: "100%", overflow: "hidden", marginBottom: "32px", minHeight: "500px" }}>
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        <style jsx>{`
          @media (max-width: 768px) {
            div[style*="maxWidth: 1400px"] {
              padding: 48px 16px;
            }
            section[style*="marginBottom: 32px"] {
              margin-bottom: 24px;
              min-height: 300px;
            }
          }
        `}</style>
      </div>
    </section>
  );
}