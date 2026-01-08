// app/typing-speed-test/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Free Typing Speed Test | Check WPM & Accuracy – OrangeType",
    description:
        "Take a free typing speed test online with OrangeType. Check your WPM, accuracy, and improve typing skills using real-time analytics and a distraction-free interface.",

    alternates: {
        canonical: "https://orangetype.in/typing-speed-test",
    },

    openGraph: {
        title: "Free Typing Speed Test – OrangeType",
        description:
            "Test your typing speed online for free. Measure WPM, accuracy, and improve typing performance with OrangeType.",
        url: "https://orangetype.in/typing-speed-test",
        siteName: "OrangeType",
        type: "website",
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
