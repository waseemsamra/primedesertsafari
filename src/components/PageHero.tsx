"use client";

import Image from "next/image";

interface HeroProps {
  src: string;
  alt: string;
  desktopHeight: number;
  mobileHeight: number;
  objectFit?: "cover" | "contain";
}

export default function PageHero({ src, alt, desktopHeight, mobileHeight, objectFit = "cover" }: HeroProps) {
  return (
    <div style={{ padding: "0 10%", marginBottom: 0 }}>
      <div
        style={{
          position: "relative",
          height: desktopHeight,
          borderRadius: 20,
          overflow: "hidden",
          width: "100%",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={desktopHeight}
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          style={{ width: "100%", height: "100%", objectFit, borderRadius: 20 }}
        />
      </div>
      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="height: ${desktopHeight}"] { height: ${mobileHeight}px; }
        }
      `}</style>
    </div>
  );
}