'use client'
import { AnimatePresence, motion } from 'framer-motion'
import React, { useState } from 'react'

const ChallengeInviteCountdown = ({ value, onCancel }: { value: number, onCancel: () => void }) => {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            layout
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            
            className="bg-black/90 fixed bottom-5 border-2 border-gray-700 right-5 rounded-full p-0.5 flex items-center overflow-hidden cursor-pointer"
        >
            {/* Hidden text (shows on hover) */}
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        key="cancel-text"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={onCancel}
                        className="px-3 whitespace-nowrap text-primary text-sm font-medium"
                    >
                        Cancel Challenge Request
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Countdown Circle */}
            <div className="w-14 h-14 border-2 border-gray-700 rounded-full flex items-center justify-center shrink-0">
                <AnimatePresence>
                    <motion.div
                        key="countdown-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full bg-white rounded-full flex items-center justify-center"
                    >
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={value}
                                initial={{ y: 40, opacity: 0, scale: 0.6 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                exit={{ y: -40, opacity: 0, scale: 0.6 }}
                                transition={{ duration: 0.4, ease: 'easeOut' }}
                                className="text-primary text-2xl font-bold"
                            >
                                {value}
                            </motion.span>
                        </AnimatePresence>
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    )
}

export default ChallengeInviteCountdown
