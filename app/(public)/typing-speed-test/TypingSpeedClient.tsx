'use client';

import { motion } from "framer-motion";
import { FaKeyboard, FaBullseye, FaChartLine } from "react-icons/fa";
import TypingChart from "./typing-chart";

export default function TypingSpeedClient() {
    return (
        <section className="max-w-4xl mx-auto mx-auto px-10 max-sm:px-5 xl:px-0 pb-24 space-y-12">
            {/* FEATURES */}
            <div className="grid md:grid-cols-3 gap-6">
                <Feature
                    icon={<FaKeyboard />}
                    title="Real-Time Typing Test"
                    desc="Instant WPM calculation with live keystroke tracking."
                />
                <Feature
                    icon={<FaBullseye />}
                    title="Accuracy First"
                    desc="Improve accuracy before speed for better long-term results."
                />
                <Feature
                    icon={<FaChartLine />}
                    title="Progress Analytics"
                    desc="Track your typing performance with visual insights."
                />
            </div>

            {/* CHART */}
            <TypingChart />

            {/* CTA */}
            <motion.div
                whileHover={{ scale: 1.04 }}
                className="text-center"
            >
                <a
                    href="/"
                    className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl"
                >
                    Start Free Typing Test
                </a>
            </motion.div>
        </section>
    );
}

function Feature({
    icon,
    title,
    desc,
}: {
    icon: React.ReactNode;
    title: string;
    desc: string;
}) {
    return (
        <div className="bg-[#121212] border border-gray-800 rounded-xl p-6">
            <div className="text-orange-500 text-2xl mb-3">{icon}</div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="text-sm text-gray-400">{desc}</p>
        </div>
    );
}
