"use client";

import { motion } from "framer-motion";

export default function WeekTimeline() {
    const weeks = ["Week 1", "Week 2", "Week 3"];

    return (
        <div style={{ display: "flex", gap: "10px", marginTop: "10px", justifyContent: "center" }}>
            {weeks.map((week, index) => (
                <motion.div
                    key={week}
                    initial={{ opacity: 0, x: -20, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: index * 0.5, duration: 0.5, type: "spring" }}
                    style={{
                        border: "2px solid #ff69b4",
                        padding: "10px 20px",
                        borderRadius: "8px",
                        color: "#fff",
                        backgroundColor: "rgba(255, 105, 180, 0.1)"
                    }}
                >
                    {week}
                </motion.div>
            ))}
        </div>
    );
}
