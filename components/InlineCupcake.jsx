"use client";

import { motion } from "framer-motion";

const CupcakeSVG = () => (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
        <path fill="#F0C419" d="M106.5 272h299l-25 192h-249z" />
        <path fill="#FF69B4" d="M433.2 233c0-21.5-17.5-39-39-39-6.3 0-12.2 1.5-17.5 4.1-8.1-15.6-24.3-26.4-43.1-26.4-9.3 0-18 2.7-25.3 7.3-8-22.3-29.4-38.3-54.3-38.3-24.9 0-46.3 16-54.3 38.3-7.3-4.6-16-7.3-25.3-7.3-18.8 0-35 10.8-43.1 26.4-5.3-2.6-11.2-4.1-17.5-4.1-21.5 0-39 17.5-39 39 0 21.2 17.5 38.5 39 39h280.4c21.5-.5 39-17.8 39-39z" />
        <circle fill="#D32F2F" cx="256" cy="120" r="25" />
        <path fill="#FFC107" d="M106.5 272l17 192h50l-17-192h-50zm100 0l-17 192h50l17-192h-50zm100 0l-17 192h50l17-192h-50z" />
    </svg>
);

export default function InlineCupcake({ size = 80 }) {
    return (
        <motion.div
            className="inline-cupcake"
            style={{ width: size, height: size, display: 'inline-block', verticalAlign: 'middle', marginLeft: '10px' }}
            initial={{ y: -50, opacity: 0, rotate: -10 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
            <CupcakeSVG />
        </motion.div>
    );
}
