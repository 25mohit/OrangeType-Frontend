'use client';

import { motion } from "framer-motion";
import { FaKeyboard, FaBullseye, FaChartLine } from "react-icons/fa";
import TypingChart from "./typing-chart";

export default function TypingSpeedClient() {
    return (
        <section className="my-14 flex flex-col gap-8 sm:my-16">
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
                    className="inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-sm:text-sm"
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
        <div className="static-card p-6">
            <div className="mb-3 text-2xl text-primary">{icon}</div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="font-sans text-sm leading-6 text-secondary">{desc}</p>
        </div>
    );
}
