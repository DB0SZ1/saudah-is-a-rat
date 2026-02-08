"use client";

import { motion } from "framer-motion";

const HeartSVG = () => (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff69b4" />
                <stop offset="50%" stopColor="#ff1493" />
                <stop offset="100%" stopColor="#c71585" />
            </linearGradient>
            <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <path
            fill="url(#heartGradient)"
            filter="url(#glow)"
            d="M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z"
        />
    </svg>
);

export default function InlineHeart({ size = 50 }) {
    return (
        <motion.div
            className="inline-heart"
            style={{
                width: size,
                height: size,
                display: 'inline-block',
                verticalAlign: 'middle',
                marginLeft: '10px'
            }}
            animate={{
                scale: [1, 1.15, 1],
                filter: [
                    "drop-shadow(0 0 5px rgba(255,105,180,0.5))",
                    "drop-shadow(0 0 15px rgba(255,105,180,0.8))",
                    "drop-shadow(0 0 5px rgba(255,105,180,0.5))"
                ]
            }}
            transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        >
            <HeartSVG />
        </motion.div>
    );
}
