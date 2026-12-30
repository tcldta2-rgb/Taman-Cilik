"use client";

import React from "react";
import { motion } from "framer-motion";

export type KikiMood = "wave" | "happy" | "cheer" | "encourage" | "idle";

interface KikiMascotProps {
  mood?: KikiMood;
  size?: number;
  className?: string;
}

/**
 * Original bunny mascot: Kiki si Kelinci.
 * Soft pastel cream & peach bunny in cheerful teal overalls with a daisy badge.
 */
export function KikiMascot({
  mood = "happy",
  size = 150,
  className = "",
}: KikiMascotProps) {
  const isCheering = mood === "cheer";
  const isWaving = mood === "wave";
  const isEncouraging = mood === "encourage";

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      animate={
        isCheering
          ? { y: [0, -12, 0], rotate: [0, -3, 3, 0] }
          : { y: [0, -4, 0] }
      }
      transition={{
        duration: isCheering ? 0.9 : 2.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 180 190"
        className="w-full h-full drop-shadow-md"
        aria-label="Kiki si Kelinci"
      >
        {/* Ground shadow */}
        <ellipse cx="90" cy="178" rx="48" ry="8" fill="#2D3142" opacity="0.09" />

        {/* Left Ear */}
        <g transform="rotate(-12 64 52)">
          <ellipse cx="64" cy="40" rx="16" ry="36" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />
          <ellipse cx="64" cy="42" rx="8.5" ry="25" fill="#FFB8B8" />
        </g>

        {/* Right Ear (playful slight tilt) */}
        <g transform="rotate(14 116 52)">
          <ellipse cx="116" cy="40" rx="16" ry="36" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />
          <ellipse cx="116" cy="42" rx="8.5" ry="25" fill="#FFB8B8" />
        </g>

        {/* Body / Overalls */}
        <rect
          x="52"
          y="108"
          width="76"
          height="60"
          rx="32"
          fill="#4ECDC4"
          stroke="#2FA69E"
          strokeWidth="3"
        />
        {/* Overall straps */}
        <rect x="61" y="102" width="12" height="22" rx="6" fill="#3ABAB1" />
        <rect x="107" y="102" width="12" height="22" rx="6" fill="#3ABAB1" />
        {/* Overall buttons */}
        <circle cx="67" cy="120" r="4" fill="#FFD166" />
        <circle cx="113" cy="120" r="4" fill="#FFD166" />

        {/* Daisy pocket badge */}
        <rect x="74" y="128" width="32" height="24" rx="10" fill="#38B2A9" />
        <circle cx="90" cy="140" r="3.5" fill="#FFD166" />
        <circle cx="90" cy="134" r="3" fill="#FFFFFF" />
        <circle cx="90" cy="146" r="3" fill="#FFFFFF" />
        <circle cx="84" cy="140" r="3" fill="#FFFFFF" />
        <circle cx="96" cy="140" r="3" fill="#FFFFFF" />

        {/* Feet */}
        <ellipse cx="70" cy="169" rx="15" ry="9" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />
        <ellipse cx="110" cy="169" rx="15" ry="9" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />

        {/* Left Arm */}
        <g transform={isCheering ? "rotate(-45 50 122)" : "rotate(12 50 122)"}>
          <ellipse cx="44" cy="126" rx="14" ry="10" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />
        </g>

        {/* Right Arm (waving!) */}
        <motion.g
          animate={
            isWaving || isCheering
              ? { rotate: [-28, -50, -24, -50, -28] }
              : { rotate: -10 }
          }
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "128px", originY: "122px" }}
        >
          <ellipse cx="136" cy="122" rx="15" ry="10" fill="#FFE6CE" stroke="#E5B993" strokeWidth="3" />
        </motion.g>

        {/* Head */}
        <ellipse
          cx="90"
          cy="82"
          rx="42"
          ry="36"
          fill="#FFF0E0"
          stroke="#E5B993"
          strokeWidth="3"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="62" cy="90" rx="8" ry="5" fill="#FF9E9E" opacity="0.65" />
        <ellipse cx="118" cy="90" rx="8" ry="5" fill="#FF9E9E" opacity="0.65" />

        {/* Eyes */}
        {isCheering ? (
          <>
            <path d="M 67 80 Q 74 72 81 80" fill="none" stroke="#2D3142" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 99 80 Q 106 72 113 80" fill="none" stroke="#2D3142" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="74" cy="78" r="6" fill="#2D3142" />
            <circle cx="106" cy="78" r="6" fill="#2D3142" />
            <circle cx="76" cy="76" r="2.2" fill="#FFFFFF" />
            <circle cx="108" cy="76" r="2.2" fill="#FFFFFF" />
          </>
        )}

        {/* Cute nose */}
        <ellipse cx="90" cy="87" rx="5" ry="3.5" fill="#FF7B89" />

        {/* Mouth */}
        {isCheering ? (
          <path
            d="M 80 94 Q 90 107 100 94 Z"
            fill="#FF7B89"
            stroke="#2D3142"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        ) : isEncouraging ? (
          <path
            d="M 82 96 Q 90 101 98 96"
            fill="none"
            stroke="#2D3142"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 80 94 Q 85 100 90 95 Q 95 100 100 94"
            fill="none"
            stroke="#2D3142"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
}
