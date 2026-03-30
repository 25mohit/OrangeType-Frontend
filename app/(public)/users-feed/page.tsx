import React from 'react'
import UsersFeedUI from './component/UsersFeedUI'
import { Metadata } from 'next';

const isP = process.env.NEXT_PUBLIC_ENV === "production";

export const metadata: Metadata = {
  title: "Find Typing Friends & Community",

  description:
    "Discover and connect with typing enthusiasts on OrangeType. Follow users, compare typing speed, view achievements, and grow together in the typing community.",

  keywords: [
    "typing community",
    "find typing friends",
    "typing users directory",
    "typing leaderboard users",
    "connect with typists",
    "orangetype community",
    "typing speed profiles",
    "follow typing users",
  ],

  alternates: {
    canonical: "https://orangetype.in/users-feed",
  },

  robots: {
    index: isP,
    follow: isP,
  },

  openGraph: {
    title: "Find Typing Friends & Community",
    description:
      "Explore typing profiles, follow users, and join the OrangeType typing community.",
    url: "https://orangetype.in/users-feed",
    siteName: "OrangeType",
    type: "website",
    images: [
      {
        url: "https://orangetype-avatar.s3.ap-south-1.amazonaws.com/assets/og-community.png",
        width: 1200,
        height: 630,
        alt: "OrangeType Community",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Find Typing Friends | OrangeType",
    description:
      "Join the OrangeType community. Follow users and track typing performance.",
    images: [
      "https://orangetype-avatar.s3.ap-south-1.amazonaws.com/assets/og-community.png",
    ],
  },
};

const page = () => {
  return (
    <>
      {/* ✅ SEO content */}
      <section className="sr-only">
        <h1>Typing Community – Find Typing Friends</h1>
        <p>
          Explore the OrangeType typing community. Discover users, follow typing profiles,
          compare typing speed, accuracy, and achievements. Connect with typists and grow together.
        </p>
      </section>
      <UsersFeedUI />
    </>
  )
}

export default page