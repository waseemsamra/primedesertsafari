import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Prime Desert Safari — clear pricing, genuinely free cancellation up to 24 hours before your visit, and a real support team for Dubai desert safari, dhow cruise, water sport, and city attraction bookings.",
  alternates: { canonical: "https://www.primedesertsafari.com/about" },
  openGraph: {
    title: "About Us | Prime Desert Safari",
    description: "About Prime Desert Safari — clear pricing, genuinely free cancellation up to 24 hours before your visit.",
    url: "https://www.primedesertsafari.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Prime Desert Safari",
    description: "About Prime Desert Safari — clear pricing, genuinely free cancellation up to 24 hours before your visit.",
  },
};

const P = "+971 50 133 2442";
const EMAIL = "bookings@primedesertsafari.com";

export default function AboutPage() {
  return (
    <main className="container" style={{ padding: "0 0 72px" }}>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          borderRadius: 24,
          overflow: "hidden",
          height: 320,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #862f08 0%, #6d2406 100%)",
          marginBottom: 56,
        }}
      >
        <img
          src="https://ik.imagekit.io/piwakgkp8/UAE_Desert_Adventures_Await_Om684eaXx.png?updatedAt=1794172190357"
          alt="About Prime Desert Safari"
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            color: "#fff",
            padding: "0 24px",
            zIndex: 2,
          }}
        >
          <h1 style={{ fontSize: 40, fontWeight: 800, margin: "0 0 12px", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
            About Us
          </h1>
          <p style={{ fontSize: 18, margin: 0, opacity: 0.95, maxWidth: 600, lineHeight: 1.5 }}>
            Transparent pricing, honest operators, and unforgettable desert experiences across the UAE.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section style={{ marginBottom: 56, textAlign: "center", maxWidth: 720, margin: "0 auto 56px" }}>
        <p style={{ fontSize: 17, color: "#475569", lineHeight: 1.7, marginBottom: 16 }}>
          Dubai has no shortage of things to do. It has a shortage of operators who tell you the price up front.
        </p>
        <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.7, margin: 0 }}>
          We curate a focused set of Dubai experiences — desert safaris, dhow cruises, water sports, and city
          attractions — and we handle the booking details so you can arrive and simply enjoy the day.
        </p>
      </section>

      {/* Value Cards */}
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 32, color: "#111827" }}>Why book with us</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          <FeatureCard
            icon="💰"
            title="Clear Pricing"
            body="The price you see is the price you pay. Mandatory extras are shown before you book — never added at checkout."
          />
          <FeatureCard
            icon="✂️"
            title="Free Cancellation"
            body="Cancel free up to 24 hours before your visit and receive a full refund to your original payment method."
          />
          <FeatureCard
            icon="🏜️"
            title="Vetted Experiences"
            body="We work with a limited group of trusted operators rather than listing everything available in Dubai."
          />
          <FeatureCard
            icon="👤"
            title="Real Support"
            body="Questions go to our support team, not a queue. You get an answer with your booking reference in view."
          />
        </div>
      </section>

      {/* How We Work */}
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 32, color: "#111827" }}>How we work</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640, margin: "0 auto" }}>
          <StepRow number={1} title="Choose your experience" body="Browse desert safaris, city tours, cruises, and attractions across Dubai, Abu Dhabi, and Ras Al Khaimah." />
          <StepRow number={2} title="Book with confidence" body="See the full price, inclusions, and cancellation terms before you commit. No hidden charges." />
          <StepRow number={3} title="Enjoy the day" body="We handle pickup and logistics. On the day, you arrive and simply enjoy your experience." />
        </div>
      </section>

      {/* Company Info */}
      <section style={{ marginBottom: 56, background: "#f8fafc", borderRadius: 16, padding: 40, border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20, color: "#111827" }}>Our organisation</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          <div style={{ color: "#475569", lineHeight: 1.7 }}>
            <p style={{ marginBottom: 8 }}>
              We are a brand of <strong>Madinat al Nojoom</strong>, a licensed Dubai tour operator with DED Trade License
              No. 869907.
            </p>
            <p style={{ marginBottom: 8 }}>
              Registered office: Mulk Mohammad Hashim Alawi Al-Saff — Al Mirr, B-19, Office No. B-19, Dubai, UAE.
            </p>
            <p style={{ marginBottom: 8 }}>
              Contact: {EMAIL} | {P}
            </p>
          </div>
          <div style={{ color: "#475569", lineHeight: 1.7 }}>
            <p style={{ marginBottom: 8 }}>
              All bookings made through this site are contracted with Madinat al Nojoom. Services may be fulfilled by
              Madinat al Nojoom directly or by licensed third-party suppliers.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 16, color: "#111827" }}>Get in touch</h2>
        <p style={{ color: "#475569", marginBottom: 20 }}>{"Questions about a tour, a booking, or a partnership? We're here to help."}</p>
        <Link
          href="/contact"
          style={{
            display: "inline-block",
            padding: "14px 32px",
            background: "#862f08",
            color: "#fff",
            borderRadius: 10,
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <section
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: 14,
        padding: 24,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
      <h3 style={{ fontSize: 17, fontWeight: 800, margin: "0 0 10px", color: "#111827" }}>{title}</h3>
      <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.6, margin: 0 }}>{body}</p>
    </section>
  );
}

function StepRow({ number, title, body }: { number: number | string; title: string; body: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "#862f08",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: 16,
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 800, margin: "0 0 6px", color: "#111827" }}>{title}</h3>
        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.6, margin: 0 }}>{body}</p>
      </div>
    </div>
  );
}
