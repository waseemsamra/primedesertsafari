import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Prime Desert Safari for tour inquiries, bookings, changes, cancellations, and business details.",
  alternates: { canonical: "https://www.primedesertsafari.com/contact" },
  openGraph: {
    title: "Contact Us | Prime Desert Safari",
    description: "Contact Prime Desert Safari for tour inquiries, bookings, changes, cancellations, and business details.",
    url: "https://www.primedesertsafari.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Prime Desert Safari",
    description: "Contact Prime Desert Safari for tour inquiries, bookings, changes, cancellations, and business details.",
  },
};

const PHONE = "+971 50 133 2442";
const EMAIL = "bookings@primedesertsafari.com";
const WHATSAPP = "https://wa.me/971501332442";

export default function ContactPage() {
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
          src="https://ik.imagekit.io/piwakgkp8/Dubai_City_Tour__Discover_Iconic_Dubai_J6W-SdcNW.png?updatedAt=1794172190357"
          alt="Contact Prime Desert Safari"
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
            Contact Us
          </h1>
          <p style={{ fontSize: 18, margin: 0, opacity: 0.95, maxWidth: 600, lineHeight: 1.5 }}>
            Have questions? Reach us by phone, WhatsApp, or email — we respond quickly.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 32, color: "#111827", textAlign: "center" }}>
          Get in touch
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          <ContactCard
            icon="📞"
            title="Call Us"
            body={PHONE}
            href={`tel:${PHONE.replace(/\s+/g, "")}`}
            label="Call now"
          />
          <ContactCard
            icon="💬"
            title="WhatsApp"
            body="Chat with us on WhatsApp"
            href={WHATSAPP}
            label="Open chat"
            external
          />
          <ContactCard
            icon="✉️"
            title="Email Us"
            body={EMAIL}
            href={`mailto:${EMAIL}`}
            label="Send email"
          />
        </div>
      </section>

      {/* Contact Form */}
      <section style={{ marginBottom: 56, maxWidth: 600, margin: "0 auto" }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24, color: "#111827", textAlign: "center" }}>
          Send us a message
        </h2>
        <form
          action="https://formspree.io/f/your-form-id"
          method="POST"
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Field
              label="Full name"
              placeholder="John Doe"
              name="name"
              type="text"
              required
            />
            <Field
              label="Email address"
              placeholder="you@example.com"
              name="email"
              type="email"
              required
            />
          </div>
          <Field
            label="Phone number"
            placeholder="+971 50 123 4567"
            name="phone"
            type="tel"
          />
          <Field
            label="Message"
            placeholder="Tell us about your inquiry..."
            name="message"
            type="textarea"
            required
          />
          <button
            type="submit"
            style={{
              padding: "14px 24px",
              background: "#862f08",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 8, textAlign: "center" }}>
            Or email us directly at {EMAIL}
          </p>
        </form>
      </section>

      {/* Quick Info */}
      <section style={{ marginBottom: 40, background: "#f8fafc", borderRadius: 16, padding: 32, border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16, color: "#111827" }}>Before you book</h2>
        <ul style={{ color: "#475569", lineHeight: 1.8, margin: 0, paddingLeft: 20 }}>
          <li style={{ marginBottom: 8 }}>
            Check the tour page for inclusions, exclusions, duration, pickup information, age limits, and price details.
          </li>
          <li style={{ marginBottom: 8 }}>
            Review our{" "}
            <Link href="/terms-and-conditions" style={{ color: "#862f08", fontWeight: 600, textDecoration: "underline" }}>
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link href="/cancellation-refund" style={{ color: "#862f08", fontWeight: 600, textDecoration: "underline" }}>
              Cancellation &amp; Refund Policy
            </Link>.
          </li>
          <li style={{ marginBottom: 0 }}>
            For changes or cancellations, contact us with your booking reference, tour name, and travel date.
          </li>
        </ul>
      </section>

      {/* Business Details */}
      <section style={{ textAlign: "center", color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>
        <p style={{ marginBottom: 8 }}><strong>Business name:</strong> Prime Desert Safari</p>
        <p style={{ marginBottom: 8 }}><strong>Phone:</strong> <a href={`tel:${PHONE.replace(/\s+/g, "")}`} style={{ color: "#862f08", textDecoration: "underline" }}>{PHONE}</a></p>
        <p style={{ marginBottom: 8 }}><strong>WhatsApp:</strong> <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: "#862f08", textDecoration: "underline" }}>Chat on WhatsApp</a></p>
        <p style={{ marginBottom: 8 }}><strong>Email:</strong> <a href={`mailto:${EMAIL}`} style={{ color: "#862f08", textDecoration: "underline" }}>{EMAIL}</a></p>
        <p style={{ marginBottom: 8 }}><strong>Region served:</strong> Dubai, Abu Dhabi &amp; Ras Al Khaimah, UAE</p>
        <p style={{ marginBottom: 0 }}><strong>Trade License:</strong> Madinat al Nojoom — Dubai DED License No. 869907</p>
      </section>
    </main>
  );
}

function ContactCard({ icon, title, body, href, label, external }: { icon: string; title: string; body: string; href: string; label: string; external?: boolean }) {
  return (
    <section
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: 14,
        padding: 24,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div style={{ fontSize: 26, marginBottom: 14 }}>{icon}</div>
      <h3 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 8px", color: "#111827" }}>{title}</h3>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "#862f08", fontWeight: 700, textDecoration: "underline", marginBottom: 10, display: "inline-block" }}>
          {body}
        </a>
      ) : (
        <a href={href} style={{ color: "#862f08", fontWeight: 700, textDecoration: "underline", marginBottom: 10, display: "inline-block" }}>
          {body}
        </a>
      )}
      <a
        href={href}
        style={{
          display: "inline-block",
          padding: "8px 16px",
          background: "#f1f5f9",
          color: "#475569",
          borderRadius: 8,
          textDecoration: "none",
          fontWeight: 700,
          fontSize: 13,
        }}
      >
        {label}
      </a>
    </section>
  );
}

function Field({ label, placeholder, name, type, required }: { label: string; placeholder: string; name: string; type: string; required?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>{label}</label>
      {type === "textarea" ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          rows={4}
          style={{
            width: "100%",
            padding: "10px 14px",
            border: "1px solid #d1d5db",
            borderRadius: 10,
            fontSize: 14,
            fontFamily: "inherit",
            resize: "vertical",
          }}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          style={{
            width: "100%",
            padding: "10px 14px",
            border: "1px solid #d1d5db",
            borderRadius: 10,
            fontSize: 14,
            fontFamily: "inherit",
          }}
        />
      )}
    </div>
  );
}
