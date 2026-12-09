/**
 * HeartGallery.jsx
 * 
 * A gallery of images arranged in a heart shape with framer-motion animations.
 * 
 * INSTALL: npm install framer-motion
 * USAGE:
 *   import HeartGallery from './HeartGallery';
 *   const images = ['/img1.jpg', '/img2.jpg', ...]; // 20–40 images recommended
 *   <HeartGallery images={images} />
 */

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// ─── Heart math ──────────────────────────────────────────────────────────────
function heartPoint(t: number) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
    );
    return { x, y };
}

function generateHeartPositions(count: number): Array<{ x: number, y: number }> {
    return Array.from({ length: count }, (_, i) => {
        const t = (i / count) * 2 * Math.PI;
        return heartPoint(t);
    });
}

function normalize(positions: Array<{ x: number, y: number }>, containerW: number, containerH: number, padding = 60) {
    const xs = positions.map((p) => p.x);
    const ys = positions.map((p) => p.y);
    const minX = Math.min(...xs),
        maxX = Math.max(...xs);
    const minY = Math.min(...ys),
        maxY = Math.max(...ys);
    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;

    return positions.map((p) => ({
        x: ((p.x - minX) / rangeX) * (containerW - padding * 2) + padding,
        y: ((p.y - minY) / rangeY) * (containerH - padding * 2) + padding,
    }));
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function HeartGallery({
    images = [],
    containerWidth = 560,
    containerHeight = 520,
    imageSize = 80,
    /** pulse the whole heart every N ms; set 0 to disable */
    pulseInterval = 3000,
}: {
    images: string[],
    containerWidth?: number,
    containerHeight?: number,
    imageSize?: number,
    pulseInterval?: number
}) {
    const rawPositions = generateHeartPositions(images.length);
    const positions = normalize(rawPositions, containerWidth, containerHeight);

    const [hoveredIndex, setHoveredIndex] = useState<null | number>(null);
    const [pulse, setPulse] = useState(false);

    // Periodic heart-pulse
    useEffect(() => {
        if (!pulseInterval) return;
        const id = setInterval(() => {
            setPulse(true);
            setTimeout(() => setPulse(false), 600);
        }, pulseInterval);
        return () => clearInterval(id);
    }, [pulseInterval]);

    return (
        <div
            style={{
                position: "relative",
                width: containerWidth,
                height: containerHeight,
                userSelect: "none",
            }}
        >
            {images.map((src, i) => {
                const { x, y } = positions[i];
                const isHovered = hoveredIndex === i;
                const delay = i * 0.035;

                return (
                    <motion.div
                        key={i}
                        // ── mount animation ──
                        initial={{ opacity: 0, scale: 0, rotate: -20 }}
                        animate={{
                            opacity: 1,
                            scale: pulse ? 1.15 : 1,
                            rotate: 0,
                        }}
                        transition={{
                            opacity: { delay, duration: 0.4 },
                            scale: pulse
                                ? { duration: 0.25, ease: "easeOut" }
                                : { delay, type: "spring", stiffness: 300, damping: 18 },
                            rotate: { delay, duration: 0.5, ease: "backOut" },
                        }}
                        // ── hover ──
                        whileHover={{
                            scale: 1.55,
                            zIndex: 30,
                            boxShadow: "0 8px 32px rgba(220,50,80,0.45)",
                        }}
                        style={{
                            position: "absolute",
                            left: x - imageSize / 2,
                            top: y - imageSize / 2,
                            width: imageSize,
                            height: imageSize,
                            borderRadius: "30px",
                            overflow: "hidden",
                            cursor: "pointer",
                            border: isHovered
                                ? "3px solid #ff3366"
                                : "2.5px solid rgba(255,255,255,0.85)",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
                            zIndex: isHovered ? 30 : 1,
                        }}
                        onHoverStart={() => setHoveredIndex(i)}
                        onHoverEnd={() => setHoveredIndex(null)}
                    >
                        <img
                            src={src}
                            alt={`heart-img-${i}`}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                                pointerEvents: "none",
                            }}
                        />
                    </motion.div>
                );
            })}

            {/* Central floating heart icon */}
            <motion.div
                animate={{ scale: pulse ? 1.3 : 1, opacity: pulse ? 1 : 0.35 }}
                transition={{ duration: 0.3 }}
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    fontSize: 38,
                    pointerEvents: "none",
                    filter: "drop-shadow(0 2px 8px rgba(220,50,80,0.5))",
                }}
            >
                ❤️
            </motion.div>
        </div>
    );
}


