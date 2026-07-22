"use client";
import React from "react";
import { motion } from "framer-motion";
import { DottedGlowBackground } from "./dotted-glow-background";

export const BackgroundEffects = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-[#fafafa] overflow-hidden">
      {/* Very faint, elegant technical dot grid */}
      <DottedGlowBackground
        opacity={0.35}
        gap={28}
        radius={1.5}
        color="rgba(148, 163, 184, 0.12)"
        glowColor="rgba(99, 102, 241, 0.25)"
      />

      {/* Extremely soft, ambient gradient blurs (Minimalist Google/Stripe portfolio style) */}
      <div
        className="absolute top-[-20%] left-[10%] h-[700px] w-[700px] rounded-full blur-[140px] opacity-[0.07] bg-gradient-to-tr from-blue-500 to-indigo-500 animate-pulse"
        style={{ animationDuration: "14s" }}
      />
      <div
        className="absolute bottom-[-10%] right-[10%] h-[600px] w-[600px] rounded-full blur-[140px] opacity-[0.06] bg-gradient-to-br from-cyan-400 to-emerald-400 animate-pulse"
        style={{ animationDuration: "16s" }}
      />

      {/* Subtle, soft light beam sweep (Extremely low opacity, not highlighted) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99, 102, 241, 0.04), transparent 70%)",
        }}
      />

      {/* Floating Particle Dots (Lightweight background animation) */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: Math.random() * 6 + 3,
              height: Math.random() * 6 + 3,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -120 - Math.random() * 120],
              opacity: [0, 0.3, 0.3, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 12,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 8,
            }}
          />
        ))}
      </div>

      {/* Subtle Floating Wireframe Hexagons (Small design details in the corners) */}
      <div className="absolute inset-0">
        {/* Top Left Hexagon */}
        <motion.div
          className="absolute top-12 left-12 w-16 h-16 opacity-[0.06] text-primary"
          animate={{ rotate: 360, y: [0, 8, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full fill-none stroke-current"
            strokeWidth="2"
          >
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" />
          </svg>
        </motion.div>

        {/* Bottom Right Hexagon */}
        <motion.div
          className="absolute bottom-16 right-16 w-20 h-20 opacity-[0.05] text-indigo-500"
          animate={{ rotate: -360, y: [0, -10, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full fill-none stroke-current"
            strokeWidth="2.5"
          >
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
