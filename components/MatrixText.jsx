"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function MatrixText({ targetNumber, duration = 2 }) {
    const [displayNumber, setDisplayNumber] = useState(0);

    useEffect(() => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);

            // Matrix effect: random numbers during transition
            if (progress < 1) {
                setDisplayNumber(Math.floor(Math.random() * targetNumber * 1.5));
            } else {
                setDisplayNumber(targetNumber);
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [targetNumber, duration]);

    return (
        <motion.span
            style={{
                fontFamily: "monospace",
                color: "#00ff88",
                textShadow: "0 0 5px #00ff88"
            }}
        >
            {displayNumber.toLocaleString()}
        </motion.span>
    );
}
