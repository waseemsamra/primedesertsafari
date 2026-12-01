import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Desert Safari Dubai — Prime Desert Safari",
  description:
    "Book your desert safari Dubai experience with clear pricing, hotel pickup, free cancellation, and instant confirmation. Choose from morning, evening, and private desert safari tours.",
  alternates: { canonical: "/booking" },
  openGraph: {
    title: "Book Desert Safari Dubai | Prime Desert Safari",
    description: "Book your desert safari Dubai experience with clear pricing, hotel pickup, free cancellation, and instant confirmation.",
    url: "/booking",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Desert Safari Dubai | Prime Desert Safari",
    description: "Book your desert safari Dubai experience with clear pricing, hotel pickup, free cancellation, and instant confirmation.",
  },
  robots: { index: true, follow: true },
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
