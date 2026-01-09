import AccuracyImprover from "@/app/(protected)/user/profile/component/Achivements/Icons/AccuracyImprover";
import ClutchFinish from "@/app/(protected)/user/profile/component/Achivements/Icons/ClutchFinish";
import DailyTypist from "@/app/(protected)/user/profile/component/Achivements/Icons/DailyTypist";
import SpeedStarter from "@/app/(protected)/user/profile/component/Achivements/Icons/SpeedStarter";
import StreakMaster from "@/app/(protected)/user/profile/component/Achivements/Icons/StreakMaster";
import PageLayout from "@/app/Layout/PageLayout";
import { Metadata } from "next";
import Link from "next/link";
import {
    FaKeyboard,
    FaUserFriends,
    FaChartLine,
    FaTrophy,
    FaDownload,
    FaLink,
    FaShareAlt,
    FaShieldAlt,
} from "react-icons/fa";

export const metadata: Metadata = {
    title: "Features | OrangeType – Advanced Typing Practice & Analytics Platform",
    description:
        "Explore all OrangeType features including real-time typing tests, accuracy tracking, progress analytics, friend competitions, profile sharing, and detailed performance insights.",
    keywords: [
        "typing practice features",
        "typing speed test features",
        "typing analytics",
        "typing accuracy tracking",
        "online typing practice platform",
        "OrangeType features",
    ],
    alternates: {
        canonical: "https://orangetype.in/features",
    },
    openGraph: {
        title: "OrangeType Features – Practice Typing Smarter",
        description:
            "Discover powerful typing practice features like real-time WPM tracking, accuracy-first training, detailed analytics, social competition, and test sharing.",
        url: "https://orangetype.in/features",
        siteName: "OrangeType",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

const FEATURES = [
    {
        icon: <FaKeyboard />,
        title: "Real-Time Typing Speed Test",
        desc: "Instantly measure your typing speed in WPM with live keystroke tracking and zero delay.",
    },
    {
        icon: <FaChartLine />,
        title: "Accuracy & Consistency Tracking",
        desc: "Track typing accuracy, error rate, and consistency to improve long-term performance.",
    },
    {
        icon: <FaChartLine />,
        title: "Detailed Test Analytics",
        desc: "View per-test breakdowns including WPM, accuracy, keystrokes, and time spent.",
    },
    {
        icon: <FaUserFriends />,
        title: "Friends & Social Features",
        desc: "Add friends, send requests, and track each other’s typing progress.",
    },
    {
        icon: <FaShareAlt />,
        title: "Profile Sharing",
        desc: "Share your typing profile and achievements publicly or with friends.",
    },
    {
        icon: <FaLink />,
        title: "Share Individual Test Results",
        desc: "Generate a unique link to share a specific typing test with anyone.",
    },
    {
        icon: <FaDownload />,
        title: "Download Test Reports",
        desc: "Download individual typing test results for offline review and tracking.",
    },
    {
        icon: <FaTrophy />,
        title: "Achievements & Competition",
        desc: "Earn achievements, compare stats, and compete with friends for better performance.",
    },
    {
        icon: <FaShieldAlt />,
        title: "Secure & Privacy-Focused",
        desc: "Full control over your account, profile visibility, and shared data.",
    },
];

const CONTAINER = "max-w-7xl mx-auto mx-auto px-10 max-sm:px-5 xl:px-0";

export default function FeaturesPage() {
    return (
        <PageLayout>
            <main className="text-white my-16 xl:px-0 px-10 max-sm:px-5">

                {/* HERO */}
                <section className={`text-center ${CONTAINER} space-y-4 mb-20`}>
                    <h1 className="text-5xl max-sm:text-3xl font-bold leading-tight">
                        Powerful Features Built for Typing Improvement
                    </h1>
                    <p className="text-secondary">
                        OrangeType is more than a typing test. It’s a complete typing
                        practice platform designed to improve speed, accuracy, and
                        consistency through analytics, social features, and smart tracking.
                    </p>
                </section>

                {/* FEATURE GRID */}
                <section className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${CONTAINER}`}>
                    {FEATURES.map((f, i) => (
                        <div
                            key={i}
                            className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition"
                        >
                            <div className="text-primary text-2xl mb-3">{f.icon}</div>
                            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                            <p className="text-secondary text-sm">{f.desc}</p>
                        </div>
                    ))}
                </section>

                <section className={`${CONTAINER} mt-12`}>
                    <h2 className="text-xl font-semibold text-white mb-4">
                        About Achievements
                    </h2>

                    <div className="space-y-4 text-secondary">
                        <p>
                            Achievements on OrangeType represent your progress, consistency, and
                            improvement as a typist. Each achievement is unlocked by completing
                            specific typing goals such as reaching higher typing speeds, maintaining
                            accuracy, or practicing consistently over time.
                        </p>

                        <p>
                            These achievements are designed to motivate regular practice and reward
                            accuracy-first learning. Unlocking achievements helps you track milestones
                            in your typing journey and measure long-term improvement beyond individual
                            test scores.
                        </p>

                        <p>
                            Some achievements are unlocked automatically, while others require
                            consistent effort and higher performance levels. Locked achievements
                            indicate future goals you can work toward as you continue practicing.
                        </p>
                    </div>
                </section>

                <section className={`${CONTAINER} mt-10`}>
                    <h3 className="text-lg font-semibold text-primary mb-4">
                        Types of Achievements
                    </h3>

                    <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-gray-400">
                        <li className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition">
                            <SpeedStarter className="w-12 h-12 mb-2" />
                            <p className="text-white font-medium mb-1">Speed Milestones</p>
                            <p className="text-sm">
                                Unlocked by reaching specific typing speeds such as 40 WPM, 60 WPM, or higher.
                            </p>
                        </li>

                        <li className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition">
                            <AccuracyImprover className="w-12 h-12 mb-2" />
                            <p className="text-white font-medium mb-1">Accuracy Achievements</p>
                            <p className="text-sm">
                                Earned by maintaining high typing accuracy across multiple tests.
                            </p>
                        </li>

                        <li className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition">
                            <StreakMaster className="w-12 h-12 mb-2" />
                            <p className="text-white font-medium mb-1">Consistency Badges</p>
                            <p className="text-sm">
                                Awarded for regular practice over days or weeks.
                            </p>
                        </li>

                        <li className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition">
                            <ClutchFinish className="w-12 h-12 mb-2" />
                            <p className="text-white font-medium mb-1">Challenge Achievements</p>
                            <p className="text-sm">
                                Unlocked by completing specific typing challenges or test conditions.
                            </p>
                        </li>

                        <li className="border border-gray-800 rounded-xl p-6 bg-[#15151A] hover:border-primary transition">
                            <DailyTypist className="w-12 h-12 mb-2" />
                            <p className="text-white font-medium mb-1">Progress-Based Rewards</p>
                            <p className="text-sm">
                                Recognize improvement trends rather than one-time performance.
                            </p>
                        </li>
                    </ul>
                </section>

                <section className={`${CONTAINER} mt-10`}>
                    <p className="text-sm text-gray-500">
                        Tip: Focus on accuracy and consistency to unlock achievements faster.
                        Speed improvements naturally follow disciplined practice.
                    </p>
                </section>

                <section className={`${CONTAINER} mt-10 space-y-6`}>
                    <h2 className="text-3xl font-semibold text-primary">
                        A Complete Typing Practice Ecosystem
                    </h2>

                    <p className="text-secondary">
                        OrangeType is designed as a complete typing improvement platform rather than
                        a simple typing speed calculator. Every feature is built to help users
                        understand their typing habits, track progress over time, and improve both
                        speed and accuracy in a measurable way.
                    </p>

                    <p className="text-secondary">
                        From real-time typing speed tests to detailed performance analytics and
                        social comparison, OrangeType supports long-term typing development for
                        students, professionals, and developers alike.
                    </p>
                </section>

                <section className={`${CONTAINER} mt-10 space-y-6`}>
                    <h2 className="text-2xl font-semibold text-primary">
                        Real-Time Analytics & Performance Tracking
                    </h2>

                    <p className="text-secondary">
                        OrangeType tracks more than just final typing speed. Users receive instant
                        feedback on words per minute (WPM), typing accuracy, error rate, and overall
                        consistency during every test session. This real-time feedback helps users
                        identify weak areas and improve efficiently.
                    </p>

                    <p className="text-secondary">
                        Performance data is stored securely and visualized through charts and
                        statistics, allowing users to monitor improvement trends across daily,
                        weekly, and monthly practice sessions.
                    </p>
                </section>

                <section className={`${CONTAINER} mt-10 space-y-6`}>
                    <h2 className="text-2xl font-semibold text-primary">
                        Social & Competitive Typing Features
                    </h2>

                    <p className="text-secondary">
                        Typing practice becomes more engaging when users can connect and compete.
                        OrangeType includes social features such as friend requests, profile
                        sharing, and performance comparison to encourage consistent practice.
                    </p>

                    <p className="text-secondary">
                        Users can compare typing speed, accuracy, and test history with friends,
                        share individual test results through unique links, and download reports
                        for offline tracking or sharing.
                    </p>
                </section>

                <section className={`${CONTAINER} mt-10 space-y-6`}>
                    <h2 className="text-2xl font-semibold text-primary">
                        Accuracy-First Typing Improvement
                    </h2>

                    <p className="text-secondary">
                        Unlike many typing tools that focus only on speed, OrangeType prioritizes
                        accuracy-first learning. High accuracy reduces corrections, improves
                        efficiency, and leads to sustainable speed improvements over time.
                    </p>

                    <p className="text-secondary">
                        By tracking mistakes, error patterns, and corrected speed, OrangeType helps
                        users build reliable typing habits that translate into real-world
                        productivity gains.
                    </p>
                </section>

                <section className={`${CONTAINER} mt-10 space-y-4`}>
                    <p className="text-secondary">
                        Want to experience these features in action? Try the{" "}
                        <Link
                            href="/"
                            className="text-primary underline underline-offset-4"
                        >
                            free typing speed test
                        </Link>{" "}
                        on OrangeType and start tracking your performance instantly.
                    </p>
                </section>


                {/* SEO CONTENT */}
                <section className={`${CONTAINER} mt-10 space-y-12`}>
                    <SeoBlock
                        title="Why OrangeType Is Different from Basic Typing Tests"
                        text="Unlike basic typing speed tests that only show final WPM, OrangeType focuses on accuracy, consistency, and long-term improvement. With real-time feedback, progress analytics, and social comparison, users can understand their typing habits and improve efficiently."
                    />

                    <SeoBlock
                        title="Built for Students, Professionals, and Developers"
                        text="OrangeType is ideal for exam preparation, professional productivity, programming practice, and daily typing improvement. Whether you’re aiming to type faster, reduce errors, or maintain consistent performance, the platform adapts to your goals."
                    />
                </section>

                {/* CTA */}
                <section className="text-center mt-15">
                    <Link
                        href="/"
                        className="inline-block bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl font-medium"
                    >
                        Try the Free Typing Speed Test
                    </Link>
                </section>

            </main>
        </PageLayout>
    );
}

function SeoBlock({ title, text }: { title: string; text: string }) {
    return (
        <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-primary">{title}</h2>
            <p className="text-secondary">{text}</p>
        </div>
    );
}
