'use client'

import { AnimatePresence, motion } from 'framer-motion'

type AnimatedCountdownProps = {
    value: number
}

export default function AnimatedCountdown({ value }: AnimatedCountdownProps) {
    return (
        // <div className="flex fixed top-0 left-0 w-full h-full items-center z-100 justify-center bg-black/60">
        <AnimatePresence>
            {value !== null && value > 0 && (
                <motion.div
                    key="countdown-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-10001 flex items-center justify-center bg-black/60"
                >
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={value}
                            initial={{ y: 40, opacity: 0, scale: 0.6 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            exit={{ y: -40, opacity: 0, scale: 0.6 }}
                            transition={{
                                duration: 0.4,
                                ease: 'easeOut',
                            }}
                            className="text-8xl font-extrabold text-white drop-shadow-2xl"
                        >
                            {value}
                        </motion.span>
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>
        // </div>
    )
}
