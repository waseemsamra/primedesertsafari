"use client";

import Image from "next/image";

interface HeroProps {
  src: string;
  alt: string;
  title?: string;
  desc?: string;
  height?: number;
  mobileHeight?: number;
  className?: string;
}

export default function HeroImage({
  src,
  alt,
  title,
  desc,
  height = 500,
  mobileHeight = 300,
  className = "",
}: HeroProps) {
  return (
    <section className={`container hero-section ${className}`} style={{ marginBottom: 0 }}>
      <section className="hero" style={{ height: `${height}px` }}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={height}
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
        />
        {(title || desc) && (
          <div className="hero-content sr-only">
            {title && <h1>{title}</h1>}
            {desc && <p>{desc}</p>}
          </div>
        )}
        <style jsx>{`
          .hero {
            position: relative;
            border-radius: 20px;
            overflow: hidden;
          }
          .hero img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 20px;
          }
          @media (max-width: 768px) {
            .hero { height: ${mobileHeight}px; }
          }
        `}</style>
      </section>
    </section>
  );
}