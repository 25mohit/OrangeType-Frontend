import HomeLayout from "./components/Utils/HomeLayout";
import FeaturesSelector from "./components/Utils/FeaturesSelector/FeaturesSelector";
import { Metadata } from "next";

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  title: "OrangeType - Free Typing Practice & Speed Test",
  description:
    "OrangeType is a free online typing practice platform to improve typing speed, accuracy and WPM with real-time typing tests.",
  keywords: [
    "typing practice",
    "typing speed test",
    "wpm test",
    "online typing test",
    "free typing practice",
  ],
  robots: {
    index: isP,
    follow: isP,
  },
  openGraph: {
    title: "OrangeType – Free Typing Practice & Speed Test",
    description:
      "Practice typing online and improve your speed, accuracy and WPM with OrangeType.",
    url: "https://orangetype.in",
    siteName: "OrangeType",
    images: [
      {
        url: "https://orangetype.in/og-default.png",
        width: 1200,
        height: 630,
        alt: "OrangeType Typing Practice",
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
      <div className="h-[calc(100vh-10rem)] gap-15 flex flex-col items-center justify-center">
        <HomeLayout />
        {/* <SuccessScreen /> */}
      </div>
    </>
  );
}
