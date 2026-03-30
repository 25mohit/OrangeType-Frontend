import { Metadata } from "next";
import HomeLayout from "./components/Utils/HomeLayout";

export const metadata: Metadata = {
  title: "Free Typing Speed Test & Practice",
  description:
    "Free online typing speed test by OrangeType. Practice typing, track WPM & accuracy, and improve your typing skills in real time.",

  alternates: {
    canonical: "https://orangetype.in/",
  },

  openGraph: {
    title: "Free Typing Speed Test & Practice",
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
      {/* ✅ SEO CONTENT (VISIBLE - VERY IMPORTANT FOR HOMEPAGE) */}
      <section className="max-w-3xl mx-auto text-center mt-6 text-gray-300">
        <h1 className="text-2xl font-semibold mb-3">
          Free Typing Speed Test & Practice
        </h1>
        <p className="text-sm leading-relaxed">
          OrangeType is a free online typing speed test and practice platform.
          Improve your typing speed, accuracy, and WPM with real-time feedback,
          interactive exercises, and performance tracking. Practice typing online
          and become faster and more accurate with consistent training.
        </p>
      </section>
      <div className="flex flex-1 items-center justify-center p-4">
        <HomeLayout />
        {/* <SuccessScreen /> */}
      </div>
    </>
  );
}
