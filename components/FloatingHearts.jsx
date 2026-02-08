"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// More detailed, "puffy" heart path
const HeartSVG = ({ color = "#ff69b4" }) => (
    <svg viewBox="0 0 512 512" fill={color} xmlns="http://www.w3.org/2000/svg">
        <path d="M462.3 62.6C407.5 15.9 326 24.3 275.7 76.2L256 96.5l-19.7-20.3C186.1 24.3 104.5 15.9 49.7 62.6c-62.8 53.6-66.1 149.8-9.9 207.9l193.5 199.8c12.5 12.9 32.8 12.9 45.3 0l193.5-199.8c56.3-58.1 53-154.3-9.8-207.9z" />
    </svg>
);

export default function FloatingHearts() {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const generatedHearts = Array.from({ length: 25 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: 40 + Math.random() * 80, // Bigger hearts
            duration: 15 + Math.random() * 15, // Slower, more elegant float
            delay: Math.random() * 10,
            rotation: Math.random() * 40 - 20, // Gentle tilt
            color: Math.random() > 0.6 ? "#ff1493" : "#ff69b4", // Deep pink vs Hot pink
            opacity: 0.1 + Math.random() * 0.4
        }));
        setHearts(generatedHearts);
    }, []);

    return (
        <div className="floating-hearts">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="heart"
                    initial={{
                        left: `${heart.x}%`,
                        top: "110%",
                        rotate: heart.rotation,
                        opacity: 0
                    }}
                    animate={{
                        top: "-20%",
                        opacity: [0, heart.opacity, heart.opacity, 0],
                        rotate: heart.rotation + (Math.random() > 0.5 ? 20 : -20)
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: heart.delay,
                        times: [0, 0.1, 0.9, 1]
                    }}
                    style={{
                        width: heart.size,
                        height: heart.size,
                        position: "absolute",
                        willChange: "transform" // Performance optimization
                    }}
                >
                    <HeartSVG color={heart.color} />
                </motion.div>
            ))}
        </div>
    );
}
