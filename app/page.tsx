import { Metadata } from "next";
import HomeLayout from "./components/Utils/HomeLayout";

export const metadata: Metadata = {
  title: "Free Typing Speed Test & Practice | Improve WPM Online – OrangeType",
  description:
    "Free online typing speed test by OrangeType. Practice typing, track WPM & accuracy, and improve your typing skills in real time.",

  alternates: {
    canonical: "https://orangetype.in/",
  },

  openGraph: {
    title: "Free Typing Speed Test & Practice – OrangeType",
    description:
      "Practice typing online with real-time WPM and accuracy tracking. Improve your typing speed for free using OrangeType.",
    url: "https://orangetype.in/",
    siteName: "OrangeType",
    images: [
      {
        url: "https://orangetype.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "OrangeType - Free Typing Speed Test",
      },
    ],
    type: "website",
  },
};
export default function Home() {

  return (
    <>
      {/* ✅ JSON-LD SCHEMA (THIS IS WHERE IT GOES) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "OrangeType",
            "url": "https://orangetype.in",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Web",
            "description":
              "OrangeType is a free online typing practice platform to improve typing speed, accuracy and WPM.",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            }

          }),
        }}
      />
      <div className="h-[calc(100vh-6.5rem)] gap-15 flex flex-col items-center justify-center">
        <HomeLayout />
        {/* <SuccessScreen /> */}
      </div>
    </>
  );
}
