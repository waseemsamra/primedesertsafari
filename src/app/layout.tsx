import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageProtection from "@/components/ImageProtection";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://primedesertsafari.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
    template: "%s | Prime Desert Safari",
  },
  description:
    "Book desert safari Dubai, Abu Dhabi, and Ras Al Khaimah tours. Compare morning desert safari, evening desert safari, dune buggy, quad bike, and private desert safari experiences with clear inclusions and pricing.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Prime Desert Safari",
    title: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
    description:
      "Find desert safari Dubai, Abu Dhabi desert safari, and Ras Al Khaimah desert safari tours. Check inclusions, prices, pickup details, and availability before booking.",
    images: [{ url: "/Prime-Desert-Logo.png", alt: "Prime Desert Safari" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desert Safari Dubai & UAE Tours | Prime Desert Safari",
    description:
      "Book Dubai desert safari, Abu Dhabi desert safari, dune buggy, quad bike, and private desert safari tours in the UAE.",
    images: ["/Prime-Desert-Logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=AW-926554409"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-926554409');
              gtag('config', 'G-7VQPHWLYXS');
            `,
          }}
        />
      </head>
      <body>
        <ImageProtection />
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        {children}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <div className="whatsapp-float" style={{ position: "fixed", right: 24, bottom: 24, zIndex: 9999 }}>
          <a href="https://wa.me/971501332442" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, background: "#25d366", color: "#fff", borderRadius: "50%", boxShadow: "0 4px 12px rgba(37,211,102,0.35)", textDecoration: "none", fontSize: 28 }}>
            <i className="fab fa-whatsapp" style={{ fontSize: 28 }} />
          </a>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/6b0c60779e2e4c3cf93ca414/1k8k5hl1v';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
