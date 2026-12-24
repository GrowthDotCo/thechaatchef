import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.thechaatchef.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "The Chaat Chef & Co. | Chaat Catering in Chandigarh Tricity", template: "%s | The Chaat Chef & Co." },
  description: "Discover chaat catering, live food counters and premium event catering for weddings and celebrations across Chandigarh, Mohali and Panchkula.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: siteUrl, siteName: "The Chaat Chef & Co.", title: "The Chaat Chef & Co. | Chaat Catering in Chandigarh Tricity", description: "Chaat and culinary experiences for weddings, corporate events and celebrations across the Tricity." },
  twitter: { card: "summary_large_image", title: "The Chaat Chef & Co. | Chaat Catering in Chandigarh Tricity" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
