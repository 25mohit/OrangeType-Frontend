import type { Metadata } from "next";
import { Geist, Geist_Mono, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ReduxProvider from "@/providers/ReduxProvider";
import NotificationProvider from "@/lib/NotificationProvider";
import Script from "next/script";
import GlobalLoader from "./components/Utils/GlobalLoader";
import SocketProvider from "@/providers/SocketProvider";
import { MatchProvider } from "@/context/MatchContext";
import ChallengeRequestModal from "./components/Utils/Modals/ChallengeRequestModal";
import { headers } from "next/headers";

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Add this:
const tiroHindi = Tiro_Devanagari_Hindi({
  weight: "400", // This font only comes in weight 400
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro-hindi",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orangetype.in"),

  title: {
    default: "OrangeType - Free Typing Practice & Speed Test",
    template: "%s | OrangeType",
  },
  description: "OrangeType is a free typing practice platform to improve typing speed, accuracy and WPM with real-time tests.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "typing practice",
    "typing speed test",
    "wpm",
    "online typing test",
    "orangetype",
    "free typing practice",
    "orange type",
    "hindi typing",
  ],
  authors: [{ name: "OrangeType Team" }],
  creator: "OrangeType",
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
const GTM_ID = "GTM-5P6S79H5";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get('x-nonce') || undefined;
  const analyticsEnabled = isP && requestHeaders.get('x-analytics-enabled') === '1';

  return (
    <html lang="en">
      {/* GTM Script - Load only this for Google Tracking */}
      {analyticsEnabled && <>
        <Script
          id="gtm-script"
          nonce={nonce}
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GTM_ID}');
              `,
          }}
        />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          nonce={nonce}
          data-key="ZYJGGfyL6WfnzwfQ5Vfo4w"
          strategy="afterInteractive"
        />
      </>}
      {/* <Script
        id="microsoft-clarity"
        strategy="afterInteractive"
      >
        {`
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "uskjlfr2qd");
  `}
      </Script> */}

      <body
        className={`${geistSans.variable} ${geistMono.variable} ${tiroHindi.variable} overflow-x-hidden antialiased font-mono`}
      >
          <ReduxProvider>
            <NotificationProvider />
            <GlobalLoader />
            <SocketProvider>
              <MatchProvider>
                <ChallengeRequestModal />
                <Navbar />
                <main className="flex w-full flex-col min-h-[calc(100vh-6.5rem)]">
                  {children}
                </main>
                <Footer />
              </MatchProvider>
            </SocketProvider>
          </ReduxProvider>
      </body>
    </html>
  );
}
