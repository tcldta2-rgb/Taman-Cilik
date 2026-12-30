"use client";

import React from "react";
import { IllustrationId, EMOJI_ILLUSTRATIONS } from "@/types/curriculum";

/**
 * Renders cheerful, original preschool vector illustrations for animals,
 * fruits, everyday objects, emotions, and nature scenes.
 */
interface IllustrationProps {
  id: IllustrationId;
  size?: number;
  color?: string;
  scale?: number;
  silhouette?: boolean;
  className?: string;
}

export function Illustration({
  id,
  size = 96,
  color,
  scale = 1,
  silhouette = false,
  className = "",
}: IllustrationProps) {
  const effectiveSize = Math.round(size * scale);

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        silhouette ? "brightness-0 opacity-85" : ""
      } ${className}`}
      style={{ width: effectiveSize, height: effectiveSize }}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full overflow-visible drop-shadow-sm"
        aria-hidden="true"
      >
        {renderArtwork(id, color)}
      </svg>
    </div>
  );
}

function renderArtwork(id: IllustrationId, customColor?: string): React.ReactNode {
  switch (id) {
    /* ============ MASCOT & ANIMALS ============ */
    case "kiki-bunny":
      return (
        <g>
          <ellipse cx="44" cy="28" rx="10" ry="22" fill="#FFE6CE" stroke="#D9A87E" strokeWidth="2.5" transform="rotate(-10 44 28)" />
          <ellipse cx="76" cy="28" rx="10" ry="22" fill="#FFE6CE" stroke="#D9A87E" strokeWidth="2.5" transform="rotate(10 76 28)" />
          <ellipse cx="44" cy="29" rx="5" ry="15" fill="#FFB8B8" transform="rotate(-10 44 29)" />
          <ellipse cx="76" cy="29" rx="5" ry="15" fill="#FFB8B8" transform="rotate(10 76 29)" />
          <circle cx="60" cy="64" r="28" fill="#FFF0E0" stroke="#D9A87E" strokeWidth="2.5" />
          <circle cx="49" cy="61" r="4" fill="#2D3142" />
          <circle cx="71" cy="61" r="4" fill="#2D3142" />
          <ellipse cx="60" cy="68" rx="4" ry="2.8" fill="#FF7B89" />
          <path d="M52 74 Q60 80 68 74" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="38" y="88" width="44" height="24" rx="12" fill="#4ECDC4" stroke="#2FA69E" strokeWidth="2.5" />
        </g>
      );

    case "bobi-bear":
      return (
        <g>
          <circle cx="34" cy="34" r="13" fill="#C68B59" stroke="#8C5A32" strokeWidth="2.5" />
          <circle cx="86" cy="34" r="13" fill="#C68B59" stroke="#8C5A32" strokeWidth="2.5" />
          <circle cx="34" cy="34" r="7" fill="#F2C9A0" />
          <circle cx="86" cy="34" r="7" fill="#F2C9A0" />
          <circle cx="60" cy="62" r="34" fill="#C68B59" stroke="#8C5A32" strokeWidth="2.5" />
          <ellipse cx="60" cy="70" rx="16" ry="13" fill="#F2C9A0" />
          <circle cx="46" cy="54" r="4.2" fill="#2D3142" />
          <circle cx="74" cy="54" r="4.2" fill="#2D3142" />
          <ellipse cx="60" cy="65" rx="6" ry="4.5" fill="#4A2E1B" />
          <path d="M52 73 Q60 79 68 73" fill="none" stroke="#4A2E1B" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "sisi-duck":
      return (
        <g>
          <ellipse cx="58" cy="78" rx="30" ry="22" fill={customColor || "#FFD166"} stroke="#E0A82E" strokeWidth="2.5" />
          <circle cx="68" cy="45" r="21" fill={customColor || "#FFD166"} stroke="#E0A82E" strokeWidth="2.5" />
          <ellipse cx="90" cy="48" rx="12" ry="6" fill="#FF8C42" stroke="#D96A22" strokeWidth="2" />
          <circle cx="72" cy="40" r="3.8" fill="#2D3142" />
          <circle cx="73.2" cy="38.8" r="1.4" fill="#FFF" />
          <path d="M40 76 Q58 68 66 82 Q52 90 40 76Z" fill="#FFE28A" stroke="#E0A82E" strokeWidth="2" />
          <path d="M50 100 L48 110 M66 100 L64 110" stroke="#FF8C42" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "cici-cat":
      return (
        <g>
          <polygon points="30,48 36,18 54,36" fill={customColor || "#FFAEBC"} stroke="#D97E8E" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="90,48 84,18 66,36" fill={customColor || "#FFAEBC"} stroke="#D97E8E" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="62" r="32" fill={customColor || "#FFD6DF"} stroke="#D97E8E" strokeWidth="2.5" />
          <circle cx="48" cy="58" r="4" fill="#2D3142" />
          <circle cx="72" cy="58" r="4" fill="#2D3142" />
          <polygon points="56,66 64,66 60,71" fill="#FF6B81" />
          <path d="M51 76 Q60 82 69 76" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 62 L38 64 M22 70 L38 69 M82 64 L98 62 M82 69 L98 70" stroke="#8C5A68" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case "miko-monkey":
      return (
        <g>
          <circle cx="24" cy="58" r="12" fill="#A66E4E" stroke="#6E442C" strokeWidth="2.5" />
          <circle cx="96" cy="58" r="12" fill="#A66E4E" stroke="#6E442C" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="32" fill="#A66E4E" stroke="#6E442C" strokeWidth="2.5" />
          <ellipse cx="60" cy="67" rx="23" ry="18" fill="#F5D3B3" />
          <circle cx="49" cy="54" r="4" fill="#2D3142" />
          <circle cx="71" cy="54" r="4" fill="#2D3142" />
          <circle cx="56" cy="64" r="2" fill="#6E442C" />
          <circle cx="64" cy="64" r="2" fill="#6E442C" />
          <path d="M49 74 Q60 82 71 74" fill="none" stroke="#6E442C" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case "lala-butterfly":
      return (
        <g>
          <ellipse cx="38" cy="48" rx="22" ry="18" fill={customColor || "#C77DFF"} stroke="#9D4EDD" strokeWidth="2.5" />
          <ellipse cx="82" cy="48" rx="22" ry="18" fill={customColor || "#C77DFF"} stroke="#9D4EDD" strokeWidth="2.5" />
          <ellipse cx="42" cy="76" rx="16" ry="14" fill="#FFAFCC" stroke="#E07A9E" strokeWidth="2.5" />
          <ellipse cx="78" cy="76" rx="16" ry="14" fill="#FFAFCC" stroke="#E07A9E" strokeWidth="2.5" />
          <rect x="54" y="34" width="12" height="54" rx="6" fill="#2D3142" />
          <path d="M56 34 Q46 18 40 22 M64 34 Q74 18 80 22" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="36" cy="46" r="6" fill="#FFD166" />
          <circle cx="84" cy="46" r="6" fill="#FFD166" />
        </g>
      );

    case "dog":
      return (
        <g>
          <ellipse cx="28" cy="62" rx="11" ry="22" fill="#9C6644" stroke="#6F4529" strokeWidth="2.5" transform="rotate(14 28 62)" />
          <ellipse cx="92" cy="62" rx="11" ry="22" fill="#9C6644" stroke="#6F4529" strokeWidth="2.5" transform="rotate(-14 92 62)" />
          <circle cx="60" cy="60" r="31" fill="#E6B88A" stroke="#9C6644" strokeWidth="2.5" />
          <circle cx="48" cy="54" r="4" fill="#2D3142" />
          <circle cx="72" cy="54" r="4" fill="#2D3142" />
          <ellipse cx="60" cy="65" rx="6.5" ry="4.5" fill="#2D3142" />
          <path d="M51 74 Q60 80 69 74" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="60" cy="80" rx="5" ry="7" fill="#FF7B89" />
        </g>
      );

    case "cow":
      return (
        <g>
          <path d="M35 30 Q26 20 34 18" fill="none" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />
          <path d="M85 30 Q94 20 86 18" fill="none" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="58" r="32" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2.5" />
          <ellipse cx="44" cy="44" rx="9" ry="7" fill="#2D3142" />
          <ellipse cx="60" cy="74" rx="22" ry="14" fill="#FFB8C6" stroke="#D97E8E" strokeWidth="2" />
          <circle cx="48" cy="52" r="4" fill="#2D3142" />
          <circle cx="72" cy="52" r="4" fill="#2D3142" />
          <circle cx="52" cy="72" r="2.5" fill="#8C4A58" />
          <circle cx="68" cy="72" r="2.5" fill="#8C4A58" />
          <path d="M52 80 Q60 85 68 80" fill="none" stroke="#8C4A58" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "bird":
      return (
        <g>
          <ellipse cx="58" cy="66" rx="28" ry="22" fill={customColor || "#5AA9E6"} stroke="#3282C4" strokeWidth="2.5" />
          <circle cx="74" cy="44" r="16" fill={customColor || "#5AA9E6"} stroke="#3282C4" strokeWidth="2.5" />
          <polygon points="88,42 104,47 88,52" fill="#FFD166" stroke="#E0A82E" strokeWidth="2" />
          <circle cx="76" cy="41" r="3.2" fill="#2D3142" />
          <ellipse cx="52" cy="68" rx="14" ry="9" fill="#9FD3FA" />
          <path d="M52 88 L50 100 M66 88 L68 100" stroke="#FF8C42" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case "fish":
      return (
        <g>
          <polygon points="28,60 10,40 10,80" fill="#FF8C42" stroke="#D96A22" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="64" cy="60" rx="34" ry="22" fill={customColor || "#FF9F1C"} stroke="#D96A22" strokeWidth="2.5" />
          <circle cx="82" cy="54" r="4.5" fill="#2D3142" />
          <circle cx="83.5" cy="52.5" r="1.5" fill="#FFFFFF" />
          <path d="M52 48 Q58 60 52 72" fill="none" stroke="#FFE28A" strokeWidth="4" strokeLinecap="round" />
          <path d="M76 66 Q84 70 90 64" fill="none" stroke="#6E3310" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case "frog":
      return (
        <g>
          <circle cx="42" cy="38" r="12" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="78" cy="38" r="12" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="42" cy="38" r="6" fill="#FFFFFF" />
          <circle cx="78" cy="38" r="6" fill="#FFFFFF" />
          <circle cx="42" cy="38" r="3.2" fill="#2D3142" />
          <circle cx="78" cy="38" r="3.2" fill="#2D3142" />
          <ellipse cx="60" cy="66" rx="34" ry="26" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
          <ellipse cx="60" cy="74" rx="22" ry="14" fill="#B7E4C7" />
          <path d="M44 66 Q60 76 76 66" fill="none" stroke="#1B4332" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "elephant":
      return (
        <g>
          <ellipse cx="26" cy="58" rx="16" ry="24" fill="#9DB4C0" stroke="#5C7582" strokeWidth="2.5" />
          <ellipse cx="94" cy="58" rx="16" ry="24" fill="#9DB4C0" stroke="#5C7582" strokeWidth="2.5" />
          <circle cx="60" cy="56" r="28" fill="#B8CCD6" stroke="#5C7582" strokeWidth="2.5" />
          <path d="M60 66 Q60 94 74 92 Q80 91 78 83" fill="none" stroke="#9DB4C0" strokeWidth="12" strokeLinecap="round" />
          <circle cx="48" cy="50" r="3.8" fill="#2D3142" />
          <circle cx="72" cy="50" r="3.8" fill="#2D3142" />
        </g>
      );

    case "lion":
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#F48C06" stroke="#D00000" strokeWidth="2.5" strokeDasharray="10 4" />
          <circle cx="60" cy="60" r="27" fill="#FFD166" stroke="#E09F1F" strokeWidth="2.5" />
          <circle cx="50" cy="54" r="3.8" fill="#2D3142" />
          <circle cx="70" cy="54" r="3.8" fill="#2D3142" />
          <polygon points="56,62 64,62 60,67" fill="#6E442C" />
          <path d="M52 72 Q60 77 68 72" fill="none" stroke="#6E442C" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    /* ============ FRUITS & VEGETABLES ============ */
    case "apple":
      return (
        <g>
          <path d="M60 28 Q64 14 76 16 Q72 28 60 28Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <path d="M60 32 L60 16" stroke="#6E442C" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M60 34 C42 24, 20 38, 24 64 C27 88, 44 102, 60 98 C76 102, 93 88, 96 64 C100 38, 78 24, 60 34Z"
            fill={customColor || "#FF595E"}
            stroke="#C9373D"
            strokeWidth="2.5"
          />
          <ellipse cx="42" cy="50" rx="6" ry="11" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 42 50)" />
        </g>
      );

    case "banana":
      return (
        <g>
          <path
            d="M28 82 Q52 104 92 70 Q106 54 96 28 Q90 22 84 26 Q86 54 64 70 Q44 82 28 74 Q22 76 28 82Z"
            fill={customColor || "#FFD166"}
            stroke="#D9A520"
            strokeWidth="2.5"
          />
          <circle cx="91" cy="24" r="3.5" fill="#6E442C" />
        </g>
      );

    case "orange":
      return (
        <g>
          <path d="M60 24 Q72 12 82 20 Q72 30 60 24Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <circle cx="60" cy="64" r="34" fill={customColor || "#FF9F1C"} stroke="#D97B00" strokeWidth="2.5" />
          <circle cx="48" cy="52" r="4" fill="#FFD166" opacity="0.6" />
          <circle cx="72" cy="70" r="2" fill="#D97B00" opacity="0.5" />
          <circle cx="52" cy="76" r="2" fill="#D97B00" opacity="0.5" />
        </g>
      );

    case "strawberry":
      return (
        <g>
          <path d="M40 34 Q60 20 80 34 L70 42 L60 34 L50 42 Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <path
            d="M34 42 C30 64, 48 98, 60 100 C72 98, 90 64, 86 42 C78 34, 42 34, 34 42Z"
            fill="#FF4D6D"
            stroke="#C9184A"
            strokeWidth="2.5"
          />
          <circle cx="48" cy="56" r="2" fill="#FFE5EC" />
          <circle cx="60" cy="52" r="2" fill="#FFE5EC" />
          <circle cx="72" cy="56" r="2" fill="#FFE5EC" />
          <circle cx="54" cy="72" r="2" fill="#FFE5EC" />
          <circle cx="66" cy="72" r="2" fill="#FFE5EC" />
          <circle cx="60" cy="86" r="2" fill="#FFE5EC" />
        </g>
      );

    case "watermelon":
      return (
        <g>
          <path d="M20 54 A40 40 0 0 0 100 54 Z" fill="#2D6A4F" stroke="#1B4332" strokeWidth="2.5" />
          <path d="M26 54 A34 34 0 0 0 94 54 Z" fill="#B7E4C7" />
          <path d="M30 54 A30 30 0 0 0 90 54 Z" fill="#FF595E" />
          <circle cx="48" cy="64" r="2.5" fill="#2D3142" />
          <circle cx="60" cy="70" r="2.5" fill="#2D3142" />
          <circle cx="72" cy="64" r="2.5" fill="#2D3142" />
        </g>
      );

    case "grapes":
      return (
        <g>
          <path d="M60 18 L60 32" stroke="#6E442C" strokeWidth="4" strokeLinecap="round" />
          <circle cx="46" cy="44" r="12" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="68" cy="44" r="12" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="38" cy="62" r="12" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="58" cy="62" r="12" fill="#A674EA" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="78" cy="62" r="12" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="48" cy="80" r="12" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="68" cy="80" r="12" fill="#A674EA" stroke="#6A2FB5" strokeWidth="2" />
          <circle cx="58" cy="96" r="11" fill="#9B5DE5" stroke="#6A2FB5" strokeWidth="2" />
        </g>
      );

    case "carrot":
      return (
        <g>
          <path d="M56 26 Q46 10 40 20 M60 26 Q60 6 66 18 M64 26 Q78 12 80 24" fill="none" stroke="#52B788" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 34 Q60 26 80 34 L64 102 Q60 108 56 102 Z" fill="#FF7B00" stroke="#D65A00" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 52 L58 52 M60 70 L70 70" stroke="#D65A00" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "broccoli":
      return (
        <g>
          <rect x="50" y="64" width="20" height="36" rx="8" fill="#74C69D" stroke="#40916C" strokeWidth="2.5" />
          <circle cx="40" cy="52" r="18" fill="#40916C" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="80" cy="52" r="18" fill="#40916C" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="60" cy="38" r="20" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
        </g>
      );

    case "tomato":
      return (
        <g>
          <circle cx="60" cy="64" r="32" fill="#FF4D4D" stroke="#C92A2A" strokeWidth="2.5" />
          <path d="M46 34 L60 40 L74 34 L64 26 L56 26 Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <ellipse cx="44" cy="54" rx="5" ry="9" fill="#FFFFFF" opacity="0.35" transform="rotate(-15 44 54)" />
        </g>
      );

    case "corn":
      return (
        <g>
          <ellipse cx="60" cy="54" rx="18" ry="34" fill="#FFD166" stroke="#E0A82E" strokeWidth="2.5" />
          <path d="M36 58 Q40 94 60 100 Q44 74 36 58Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <path d="M84 58 Q80 94 60 100 Q76 74 84 58Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <path d="M48 42 H72 M46 56 H74 M48 70 H72" stroke="#E0A82E" strokeWidth="2" strokeDasharray="4 4" />
        </g>
      );

    /* ============ TOYS, VEHICLES & OBJECTS ============ */
    case "ball":
      return (
        <g>
          <circle cx="60" cy="60" r="36" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" />
          <path d="M32 38 Q60 60 32 82" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          <path d="M88 38 Q60 60 88 82" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          <circle cx="46" cy="38" r="6" fill="#FFFFFF" opacity="0.45" />
        </g>
      );

    case "teddy":
      return renderArtwork("bobi-bear", customColor);

    case "car":
      return (
        <g>
          <path d="M26 62 L38 38 H80 L94 62 Z" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="16" y="60" width="88" height="26" rx="10" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" />
          <rect x="40" y="44" width="18" height="14" rx="3" fill="#D9F0FF" />
          <rect x="62" y="44" width="16" height="14" rx="3" fill="#D9F0FF" />
          <circle cx="36" cy="88" r="12" fill="#2D3142" />
          <circle cx="36" cy="88" r="5" fill="#E5E7EB" />
          <circle cx="84" cy="88" r="12" fill="#2D3142" />
          <circle cx="84" cy="88" r="5" fill="#E5E7EB" />
        </g>
      );

    case "bus":
      return (
        <g>
          <rect x="14" y="34" width="92" height="50" rx="12" fill={customColor || "#FFD166"} stroke="#C98A00" strokeWidth="2.5" />
          <rect x="22" y="44" width="18" height="18" rx="4" fill="#D9F0FF" />
          <rect x="46" y="44" width="18" height="18" rx="4" fill="#D9F0FF" />
          <rect x="70" y="44" width="24" height="18" rx="4" fill="#D9F0FF" />
          <circle cx="34" cy="86" r="11" fill="#2D3142" />
          <circle cx="34" cy="86" r="4.5" fill="#E5E7EB" />
          <circle cx="84" cy="86" r="11" fill="#2D3142" />
          <circle cx="84" cy="86" r="4.5" fill="#E5E7EB" />
        </g>
      );

    case "train":
      return (
        <g>
          <rect x="18" y="42" width="32" height="40" rx="6" fill="#5AA9E6" stroke="#2D3142" strokeWidth="2.5" />
          <rect x="48" y="52" width="52" height="30" rx="6" fill="#FF7B6B" stroke="#2D3142" strokeWidth="2.5" />
          <rect x="80" y="32" width="12" height="20" rx="3" fill="#2D3142" />
          <circle cx="34" cy="86" r="10" fill="#2D3142" />
          <circle cx="64" cy="86" r="10" fill="#2D3142" />
          <circle cx="88" cy="86" r="10" fill="#2D3142" />
        </g>
      );

    case "airplane":
      return (
        <g>
          <path d="M16 64 L54 56 L66 24 L78 24 L72 56 L98 56 L106 46 L112 46 L104 66 L72 68 L78 96 L66 96 L54 68 Z" fill={customColor || "#5AA9E6"} stroke="#2D3142" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="86" cy="60" r="4" fill="#FFFFFF" />
        </g>
      );

    case "boat":
      return (
        <g>
          <path d="M58 20 L58 72 L94 64 Z" fill="#FF7B6B" stroke="#C94A3B" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M24 72 H96 L84 96 H36 Z" fill={customColor || "#FFD166"} stroke="#C98A00" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 102 Q36 94 56 102 Q76 110 96 102" fill="none" stroke="#5AA9E6" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "bicycle":
      return (
        <g>
          <circle cx="32" cy="78" r="18" fill="none" stroke="#2D3142" strokeWidth="4" />
          <circle cx="88" cy="78" r="18" fill="none" stroke="#2D3142" strokeWidth="4" />
          <path d="M32 78 L54 50 H80 L88 78 M54 50 L60 78 H32 M74 42 H86" fill="none" stroke={customColor || "#4ECDC4"} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="46" y="44" width="14" height="6" rx="3" fill="#2D3142" />
        </g>
      );

    case "house":
      return (
        <g>
          <polygon points="16,56 60,20 104,56" fill="#FF7B6B" stroke="#C94A3B" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="26" y="56" width="68" height="46" rx="6" fill="#FFF3D6" stroke="#D9B36C" strokeWidth="2.5" />
          <rect x="50" y="70" width="20" height="32" rx="4" fill="#8C5A32" />
          <rect x="34" y="66" width="12" height="12" rx="2" fill="#9FD3FA" />
          <rect x="74" y="66" width="12" height="12" rx="2" fill="#9FD3FA" />
        </g>
      );

    case "tree":
      return (
        <g>
          <rect x="50" y="66" width="20" height="38" rx="6" fill="#8C5A32" stroke="#5C3A1E" strokeWidth="2.5" />
          <circle cx="42" cy="54" r="22" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="78" cy="54" r="22" fill="#52B788" stroke="#2D6A4F" strokeWidth="2.5" />
          <circle cx="60" cy="36" r="24" fill="#74C69D" stroke="#2D6A4F" strokeWidth="2.5" />
        </g>
      );

    case "flower":
      return (
        <g>
          <path d="M60 56 V104" stroke="#52B788" strokeWidth="6" strokeLinecap="round" />
          <circle cx="60" cy="28" r="14" fill={customColor || "#FF85A1"} />
          <circle cx="80" cy="44" r="14" fill={customColor || "#FF85A1"} />
          <circle cx="72" cy="66" r="14" fill={customColor || "#FF85A1"} />
          <circle cx="48" cy="66" r="14" fill={customColor || "#FF85A1"} />
          <circle cx="40" cy="44" r="14" fill={customColor || "#FF85A1"} />
          <circle cx="60" cy="48" r="12" fill="#FFD166" />
        </g>
      );

    case "sun":
      return (
        <g>
          <circle cx="60" cy="60" r="26" fill="#FFD166" stroke="#F4A261" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="20"
              x2="60"
              y2="10"
              stroke="#FFB703"
              strokeWidth="5"
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
          <circle cx="52" cy="56" r="3" fill="#2D3142" />
          <circle cx="68" cy="56" r="3" fill="#2D3142" />
          <path d="M52 66 Q60 72 68 66" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "cloud":
      return (
        <g>
          <path
            d="M32 84 H86 A16 16 0 0 0 88 52 A22 22 0 0 0 46 44 A18 18 0 0 0 32 84Z"
            fill="#E8F4FF"
            stroke="#9FD3FA"
            strokeWidth="3"
          />
        </g>
      );

    case "rain":
      return (
        <g>
          <path
            d="M32 68 H86 A15 15 0 0 0 88 38 A20 20 0 0 0 48 30 A16 16 0 0 0 32 68Z"
            fill="#CFE6FA"
            stroke="#7AB8EB"
            strokeWidth="2.5"
          />
          <path d="M40 80 L34 94 M60 80 L54 94 M80 80 L74 94" stroke="#5AA9E6" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case "rainbow":
      return (
        <g>
          <path d="M16 86 A44 44 0 0 1 104 86" fill="none" stroke="#FF595E" strokeWidth="8" strokeLinecap="round" />
          <path d="M24 86 A36 36 0 0 1 96 86" fill="none" stroke="#FFD166" strokeWidth="8" strokeLinecap="round" />
          <path d="M32 86 A28 28 0 0 1 88 86" fill="none" stroke="#52B788" strokeWidth="8" strokeLinecap="round" />
          <path d="M40 86 A20 20 0 0 1 80 86" fill="none" stroke="#5AA9E6" strokeWidth="8" strokeLinecap="round" />
        </g>
      );

    case "star":
    case "shape-star":
      return (
        <polygon
          points="60,14 73,42 104,46 81,67 87,98 60,83 33,98 39,67 16,46 47,42"
          fill={customColor || "#FFD166"}
          stroke="#E09F1F"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      );

    case "moon":
      return (
        <path
          d="M74 22 A36 36 0 1 0 96 86 A28 28 0 1 1 74 22Z"
          fill="#FFD166"
          stroke="#E0A82E"
          strokeWidth="2.5"
        />
      );

    case "cup":
      return (
        <g>
          <path d="M84 50 H96 A10 10 0 0 1 96 72 H84" fill="none" stroke="#5AA9E6" strokeWidth="6" />
          <path d="M32 42 H84 L78 94 H38 Z" fill={customColor || "#5AA9E6"} stroke="#3282C4" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      );

    case "spoon":
      return (
        <g transform="rotate(28 60 60)">
          <ellipse cx="60" cy="34" rx="16" ry="22" fill="#B8C4CC" stroke="#6C7A86" strokeWidth="2.5" />
          <rect x="55" y="54" width="10" height="52" rx="5" fill="#B8C4CC" stroke="#6C7A86" strokeWidth="2.5" />
        </g>
      );

    case "plate":
      return (
        <g>
          <circle cx="60" cy="60" r="40" fill="#FFFFFF" stroke="#9FD3FA" strokeWidth="4" />
          <circle cx="60" cy="60" r="24" fill="#EFF8FF" stroke="#CFE6FA" strokeWidth="2" />
        </g>
      );

    case "chair":
      return (
        <g>
          <rect x="34" y="22" width="52" height="36" rx="8" fill="#E6A15C" stroke="#9C5E22" strokeWidth="2.5" />
          <rect x="30" y="58" width="60" height="12" rx="5" fill="#F2B872" stroke="#9C5E22" strokeWidth="2.5" />
          <rect x="36" y="70" width="9" height="32" rx="4" fill="#9C5E22" />
          <rect x="75" y="70" width="9" height="32" rx="4" fill="#9C5E22" />
        </g>
      );

    case "bed":
      return (
        <g>
          <rect x="16" y="42" width="12" height="54" rx="4" fill="#8C5A32" />
          <rect x="92" y="56" width="12" height="40" rx="4" fill="#8C5A32" />
          <rect x="24" y="64" width="72" height="22" rx="6" fill="#5AA9E6" stroke="#3282C4" strokeWidth="2.5" />
          <rect x="28" y="52" width="22" height="14" rx="6" fill="#FFFFFF" stroke="#CFE6FA" strokeWidth="2" />
        </g>
      );

    case "book":
      return (
        <g>
          <rect x="22" y="26" width="76" height="68" rx="10" fill={customColor || "#5AA9E6"} stroke="#2D3142" strokeWidth="2.5" />
          <rect x="34" y="26" width="58" height="68" rx="6" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2" />
          <line x1="46" y1="46" x2="78" y2="46" stroke="#FF7B6B" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="60" x2="74" y2="60" stroke="#4ECDC4" strokeWidth="4" strokeLinecap="round" />
          <line x1="46" y1="74" x2="70" y2="74" stroke="#FFD166" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "pencil":
      return (
        <g transform="rotate(35 60 60)">
          <rect x="48" y="24" width="24" height="58" rx="4" fill="#FFD166" stroke="#D99B00" strokeWidth="2.5" />
          <rect x="48" y="16" width="24" height="12" rx="4" fill="#FF85A1" stroke="#C94A68" strokeWidth="2" />
          <polygon points="48,82 72,82 60,104" fill="#FFE6CE" stroke="#D99B00" strokeWidth="2" />
          <polygon points="56,95 64,95 60,104" fill="#2D3142" />
        </g>
      );

    case "umbrella":
      return (
        <g>
          <path d="M18 60 A42 42 0 0 1 102 60 Z" fill={customColor || "#FF7B6B"} stroke="#2D3142" strokeWidth="2.5" />
          <path d="M60 60 V94 A8 8 0 0 1 44 94" fill="none" stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case "shoes":
      return (
        <g>
          <path d="M24 72 H88 C98 72 98 88 86 88 H24 Z" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" />
          <path d="M24 72 L32 46 H56 L68 72" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="24" y="84" width="68" height="8" rx="4" fill="#FFFFFF" />
        </g>
      );

    case "shirt":
      return (
        <g>
          <path
            d="M36 28 L16 44 L28 60 L38 52 V94 H82 V52 L92 60 L104 44 L84 28 Q60 40 36 28Z"
            fill={customColor || "#4ECDC4"}
            stroke="#2D3142"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      );

    case "toothbrush":
      return (
        <g transform="rotate(-30 60 60)">
          <rect x="20" y="54" width="80" height="12" rx="6" fill="#4ECDC4" stroke="#2FA69E" strokeWidth="2" />
          <rect x="74" y="38" width="22" height="16" rx="4" fill="#FFFFFF" stroke="#9FD3FA" strokeWidth="2" />
        </g>
      );

    case "soap":
      return (
        <g>
          <rect x="24" y="44" width="72" height="44" rx="20" fill="#FFAFCC" stroke="#E07A9E" strokeWidth="2.5" />
          <circle cx="32" cy="30" r="8" fill="#E8F4FF" stroke="#9FD3FA" strokeWidth="2" />
          <circle cx="88" cy="28" r="10" fill="#E8F4FF" stroke="#9FD3FA" strokeWidth="2" />
          <circle cx="72" cy="20" r="6" fill="#E8F4FF" stroke="#9FD3FA" strokeWidth="2" />
        </g>
      );

    case "ice-cream":
      return (
        <g>
          <polygon points="40,56 80,56 60,104" fill="#F4A261" stroke="#C9732E" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="48" cy="48" r="16" fill={customColor || "#FF85A1"} />
          <circle cx="72" cy="48" r="16" fill="#9FD3FA" />
          <circle cx="60" cy="34" r="16" fill="#FFF3D6" stroke="#E5C687" strokeWidth="2" />
          <circle cx="60" cy="18" r="5" fill="#FF4D6D" />
        </g>
      );

    case "cake":
      return (
        <g>
          <rect x="26" y="54" width="68" height="42" rx="10" fill="#FFD6DF" stroke="#E07A9E" strokeWidth="2.5" />
          <path d="M26 64 Q42 74 60 64 Q78 74 94 64" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <rect x="56" y="28" width="8" height="26" rx="3" fill="#5AA9E6" />
          <ellipse cx="60" cy="22" rx="5" ry="7" fill="#FFD166" />
        </g>
      );

    case "balloon":
      return (
        <g>
          <path d="M60 76 Q54 92 64 106" fill="none" stroke="#8C8C8C" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="60" cy="46" rx="28" ry="34" fill={customColor || "#FF595E"} stroke="#2D3142" strokeWidth="2.5" />
          <ellipse cx="48" cy="36" rx="6" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 48 36)" />
        </g>
      );

    case "drum":
      return (
        <g>
          <rect x="26" y="42" width="68" height="48" rx="10" fill="#FF7B6B" stroke="#2D3142" strokeWidth="2.5" />
          <ellipse cx="60" cy="42" rx="34" ry="12" fill="#FFF3D6" stroke="#2D3142" strokeWidth="2.5" />
          <path d="M36 54 L60 82 L84 54" fill="none" stroke="#FFD166" strokeWidth="4" strokeLinejoin="round" />
        </g>
      );

    case "clock":
      return (
        <g>
          <circle cx="60" cy="60" r="36" fill="#FFFFFF" stroke="#5AA9E6" strokeWidth="6" />
          <line x1="60" y1="60" x2="60" y2="36" stroke="#2D3142" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="60" x2="78" y2="60" stroke="#FF7B6B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="60" r="4" fill="#2D3142" />
        </g>
      );

    /* ============ BODY, FAMILY, EMOTIONS, SOCIAL ============ */
    case "eyes":
      return (
        <g>
          <ellipse cx="38" cy="60" rx="18" ry="22" fill="#FFFFFF" stroke="#2D3142" strokeWidth="3" />
          <ellipse cx="82" cy="60" rx="18" ry="22" fill="#FFFFFF" stroke="#2D3142" strokeWidth="3" />
          <circle cx="40" cy="62" r="9" fill="#2D3142" />
          <circle cx="84" cy="62" r="9" fill="#2D3142" />
          <circle cx="43" cy="58" r="3" fill="#FFFFFF" />
          <circle cx="87" cy="58" r="3" fill="#FFFFFF" />
        </g>
      );

    case "nose":
      return (
        <g>
          <circle cx="60" cy="60" r="36" fill="#FFE6CE" stroke="#E5B993" strokeWidth="2.5" />
          <path d="M60 40 V64 Q60 74 70 70" fill="none" stroke="#B87A56" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="48" cy="52" r="3.5" fill="#2D3142" />
          <circle cx="72" cy="52" r="3.5" fill="#2D3142" />
        </g>
      );

    case "ears":
      return (
        <g>
          <path d="M46 30 C76 20, 86 58, 68 82 C58 94, 42 90, 44 76" fill="#FFE6CE" stroke="#B87A56" strokeWidth="4" strokeLinecap="round" />
          <path d="M52 46 C64 44, 66 64, 56 72" fill="none" stroke="#B87A56" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "hand":
      return (
        <g>
          <path
            d="M40 94 V50 A5 5 0 0 1 50 50 V40 A5 5 0 0 1 60 40 V36 A5 5 0 0 1 70 36 V44 A5 5 0 0 1 80 44 V78 L88 64 A5 5 0 0 1 96 70 L82 96 H40 Z"
            fill="#FFE6CE"
            stroke="#B87A56"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      );

    case "foot":
      return (
        <g>
          <ellipse cx="58" cy="68" rx="22" ry="30" fill="#FFE6CE" stroke="#B87A56" strokeWidth="2.5" />
          <circle cx="42" cy="32" r="5" fill="#FFE6CE" stroke="#B87A56" strokeWidth="2" />
          <circle cx="54" cy="28" r="5.5" fill="#FFE6CE" stroke="#B87A56" strokeWidth="2" />
          <circle cx="66" cy="30" r="5" fill="#FFE6CE" stroke="#B87A56" strokeWidth="2" />
          <circle cx="77" cy="36" r="4.5" fill="#FFE6CE" stroke="#B87A56" strokeWidth="2" />
        </g>
      );

    case "mom":
      return (
        <g>
          <circle cx="60" cy="54" r="32" fill="#4A2E1B" />
          <circle cx="60" cy="58" r="24" fill="#FFE6CE" />
          <circle cx="52" cy="56" r="3.2" fill="#2D3142" />
          <circle cx="68" cy="56" r="3.2" fill="#2D3142" />
          <path d="M52 68 Q60 74 68 68" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M36 96 C36 82, 84 82, 84 96 Z" fill="#FF85A1" />
        </g>
      );

    case "dad":
      return (
        <g>
          <path d="M36 46 Q60 22 84 46" fill="#2D3142" />
          <circle cx="60" cy="58" r="24" fill="#FFE6CE" stroke="#D9B38C" strokeWidth="2" />
          <circle cx="52" cy="56" r="3.2" fill="#2D3142" />
          <circle cx="68" cy="56" r="3.2" fill="#2D3142" />
          <path d="M52 68 Q60 74 68 68" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M34 98 C34 82, 86 82, 86 98 Z" fill="#5AA9E6" />
        </g>
      );

    case "grandma":
      return (
        <g>
          <circle cx="60" cy="24" r="12" fill="#D1D5DB" />
          <circle cx="60" cy="56" r="26" fill="#D1D5DB" />
          <circle cx="60" cy="58" r="22" fill="#FFE6CE" />
          <circle cx="51" cy="56" r="5" fill="none" stroke="#2D3142" strokeWidth="2" />
          <circle cx="69" cy="56" r="5" fill="none" stroke="#2D3142" strokeWidth="2" />
          <line x1="56" y1="56" x2="64" y2="56" stroke="#2D3142" strokeWidth="2" />
          <path d="M52 68 Q60 74 68 68" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case "baby":
      return (
        <g>
          <circle cx="60" cy="58" r="26" fill="#FFE6CE" stroke="#E5B993" strokeWidth="2.5" />
          <path d="M56 32 Q62 24 66 32" fill="none" stroke="#6E442C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="56" r="3.5" fill="#2D3142" />
          <circle cx="70" cy="56" r="3.5" fill="#2D3142" />
          <circle cx="60" cy="70" r="6" fill="#4ECDC4" />
        </g>
      );

    case "face-happy":
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#FFD166" stroke="#E0A82E" strokeWidth="3" />
          <circle cx="46" cy="52" r="4.5" fill="#2D3142" />
          <circle cx="74" cy="52" r="4.5" fill="#2D3142" />
          <ellipse cx="38" cy="64" rx="6" ry="3.5" fill="#FF7B6B" opacity="0.55" />
          <ellipse cx="82" cy="64" rx="6" ry="3.5" fill="#FF7B6B" opacity="0.55" />
          <path d="M44 68 Q60 84 76 68" fill="none" stroke="#2D3142" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "face-sad":
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#B8D8F8" stroke="#6FA8DC" strokeWidth="3" />
          <circle cx="46" cy="52" r="4.5" fill="#2D3142" />
          <circle cx="74" cy="52" r="4.5" fill="#2D3142" />
          <ellipse cx="44" cy="68" rx="4" ry="6" fill="#5AA9E6" />
          <path d="M44 78 Q60 66 76 78" fill="none" stroke="#2D3142" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "face-angry":
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#FF9E9E" stroke="#E05A5A" strokeWidth="3" />
          <path d="M38 44 L52 50 M82 44 L68 50" stroke="#2D3142" strokeWidth="4" strokeLinecap="round" />
          <circle cx="46" cy="56" r="4" fill="#2D3142" />
          <circle cx="74" cy="56" r="4" fill="#2D3142" />
          <path d="M46 76 Q60 68 74 76" fill="none" stroke="#2D3142" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "face-scared":
      return (
        <g>
          <circle cx="60" cy="60" r="38" fill="#E3D4FF" stroke="#9B72CF" strokeWidth="3" />
          <circle cx="46" cy="50" r="6" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2" />
          <circle cx="74" cy="50" r="6" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2" />
          <circle cx="46" cy="50" r="2.8" fill="#2D3142" />
          <circle cx="74" cy="50" r="2.8" fill="#2D3142" />
          <ellipse cx="60" cy="74" rx="8" ry="10" fill="#2D3142" />
        </g>
      );

    case "share-toys":
      return (
        <g>
          <circle cx="38" cy="48" r="16" fill="#FFE6CE" stroke="#D9A87E" strokeWidth="2" />
          <circle cx="82" cy="48" r="16" fill="#F5D3B3" stroke="#B8875B" strokeWidth="2" />
          <circle cx="60" cy="76" r="14" fill="#FF7B6B" stroke="#C94A3B" strokeWidth="2" />
          <path d="M46 76 H74" stroke="#4ECDC4" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case "wait-turn":
      return (
        <g>
          <circle cx="38" cy="52" r="13" fill="#5AA9E6" />
          <circle cx="62" cy="52" r="13" fill="#4ECDC4" />
          <circle cx="86" cy="52" r="13" fill="#FFD166" />
          <rect x="28" y="68" width="20" height="24" rx="8" fill="#5AA9E6" />
          <rect x="52" y="68" width="20" height="24" rx="8" fill="#4ECDC4" />
          <rect x="76" y="68" width="20" height="24" rx="8" fill="#FFD166" />
        </g>
      );

    case "say-thanks":
      return (
        <g>
          <path d="M60 88 C32 70, 24 44, 42 32 C52 26, 60 36, 60 40 C60 36, 68 26, 78 32 C96 44, 88 70, 60 88Z" fill="#FF7B89" stroke="#D94859" strokeWidth="2.5" />
          <circle cx="52" cy="54" r="3" fill="#FFFFFF" />
          <circle cx="68" cy="54" r="3" fill="#FFFFFF" />
        </g>
      );

    case "wash-hands":
      return (
        <g>
          <path d="M30 28 H64 V42 H54" fill="none" stroke="#9DB4C0" strokeWidth="8" strokeLinecap="round" />
          <path d="M54 48 L50 64 M60 48 L60 66 M66 48 L70 64" stroke="#5AA9E6" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="84" rx="22" ry="12" fill="#FFE6CE" stroke="#D9A87E" strokeWidth="2.5" />
        </g>
      );

    case "help-friend":
      return (
        <g>
          <circle cx="42" cy="46" r="16" fill="#FFD166" />
          <circle cx="78" cy="46" r="16" fill="#4ECDC4" />
          <path d="M48 66 Q60 58 72 66" fill="none" stroke="#FF7B6B" strokeWidth="6" strokeLinecap="round" />
          <path d="M54 30 L60 22 L66 30" fill="none" stroke="#FF7B6B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case "tidy-up":
      return (
        <g>
          <rect x="26" y="54" width="68" height="40" rx="10" fill="#F4A261" stroke="#C9732E" strokeWidth="2.5" />
          <circle cx="46" cy="44" r="12" fill="#FF595E" />
          <rect x="64" y="34" width="20" height="20" rx="4" fill="#5AA9E6" />
        </g>
      );

    case "basket":
      return (
        <g>
          <path d="M36 46 Q60 16 84 46" fill="none" stroke="#C9732E" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 48 H98 L86 96 H34 Z" fill="#F4A261" stroke="#C9732E" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="36" y1="64" x2="84" y2="64" stroke="#C9732E" strokeWidth="2.5" />
          <line x1="38" y1="80" x2="82" y2="80" stroke="#C9732E" strokeWidth="2.5" />
        </g>
      );

    case "pond":
      return (
        <g>
          <ellipse cx="60" cy="72" rx="46" ry="26" fill="#74C0FC" stroke="#339AF0" strokeWidth="2.5" />
          <ellipse cx="44" cy="70" rx="12" ry="6" fill="#52B788" />
          <circle cx="44" cy="66" r="4" fill="#FF85A1" />
        </g>
      );

    case "forest":
      return (
        <g>
          <rect x="28" y="66" width="12" height="28" rx="4" fill="#8C5A32" />
          <polygon points="34,24 14,68 54,68" fill="#40916C" />
          <rect x="74" y="62" width="14" height="32" rx="4" fill="#8C5A32" />
          <circle cx="81" cy="48" r="22" fill="#52B788" />
        </g>
      );

    case "sky":
      return (
        <g>
          <rect x="14" y="20" width="92" height="80" rx="16" fill="#BAE6FD" />
          <circle cx="40" cy="44" r="14" fill="#FFD166" />
          <path d="M46 72 H88 A10 10 0 0 0 88 52 A14 14 0 0 0 60 48 A12 12 0 0 0 46 72Z" fill="#FFFFFF" />
        </g>
      );

    /* ============ SHAPES ============ */
    case "shape-circle":
      return <circle cx="60" cy="60" r="36" fill={customColor || "#FF7B6B"} stroke="#2D3142" strokeWidth="3" />;
    case "shape-square":
      return <rect x="24" y="24" width="72" height="72" rx="10" fill={customColor || "#5AA9E6"} stroke="#2D3142" strokeWidth="3" />;
    case "shape-triangle":
      return <polygon points="60,20 100,96 20,96" fill={customColor || "#FFD166"} stroke="#2D3142" strokeWidth="3" strokeLinejoin="round" />;
    case "shape-rectangle":
      return <rect x="14" y="34" width="92" height="52" rx="8" fill={customColor || "#52B788"} stroke="#2D3142" strokeWidth="3" />;
    case "shape-heart":
      return (
        <path
          d="M60 96 C24 72, 16 42, 36 28 C48 20, 60 32, 60 38 C60 32, 72 20, 84 28 C104 42, 96 72, 60 96Z"
          fill={customColor || "#FF595E"}
          stroke="#2D3142"
          strokeWidth="3"
        />
      );

    /* ============ ROUTINES ============ */
    case "wake-up":
      return (
        <g>
          <rect x="20" y="64" width="80" height="28" rx="8" fill="#5AA9E6" />
          <circle cx="42" cy="48" r="16" fill="#FFD166" />
          <path d="M42 22 V14 M24 30 L18 24 M60 30 L66 24" stroke="#FFB703" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case "sleep":
      return (
        <g>
          <rect x="18" y="60" width="84" height="30" rx="8" fill="#9B72CF" />
          <path d="M74 20 A16 16 0 1 0 92 44 A12 12 0 1 1 74 20Z" fill="#FFD166" />
          <text x="26" y="42" fontSize="18" fontWeight="bold" fill="#5AA9E6">Zzz</text>
        </g>
      );

    case "eat-meal":
      return (
        <g>
          <circle cx="60" cy="64" r="30" fill="#FFFFFF" stroke="#5AA9E6" strokeWidth="4" />
          <circle cx="52" cy="60" r="10" fill="#FFD166" />
          <circle cx="68" cy="66" r="8" fill="#52B788" />
          <rect x="96" y="38" width="6" height="48" rx="3" fill="#9DB4C0" />
        </g>
      );

    case "play-park":
      return (
        <g>
          <path d="M22 88 L46 40 H60 L88 88" fill="none" stroke="#FF7B6B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="86" cy="34" r="12" fill="#FFD166" />
          <rect x="14" y="88" width="92" height="12" rx="6" fill="#52B788" />
        </g>
      );

    /* ============ ILUSTRASI TAMBAHAN (perluasan konten) ============ */
    case "mouth":
      return (
        <g>
          <ellipse cx="60" cy="64" rx="38" ry="24" fill="#E63946" />
          <ellipse cx="60" cy="66" rx="27" ry="15" fill="#7A1F2B" />
          <rect x="44" y="53" width="32" height="8" rx="3" fill="#FFFFFF" />
          <ellipse cx="60" cy="73" rx="14" ry="8" fill="#FF8FA3" />
        </g>
      );

    case "doctor":
      return (
        <g>
          <circle cx="60" cy="56" r="24" fill="#FFE6CE" />
          <path d="M36 48 C36 24, 84 24, 84 48 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="56" y="30" width="8" height="14" rx="2" fill="#E63946" />
          <rect x="53" y="33" width="14" height="8" rx="2" fill="#E63946" />
          <circle cx="52" cy="58" r="3.2" fill="#2D3142" />
          <circle cx="68" cy="58" r="3.2" fill="#2D3142" />
          <path d="M52 69 Q60 75 68 69" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 106 C32 84, 88 84, 88 106 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M48 86 Q60 106 72 86" fill="none" stroke="#4A5568" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "teacher":
      return (
        <g>
          <circle cx="60" cy="56" r="24" fill="#FFE6CE" />
          <path d="M35 54 C35 26, 85 26, 85 54 C76 40, 44 40, 35 54 Z" fill="#6B4226" />
          <circle cx="52" cy="58" r="7" fill="none" stroke="#2D3142" strokeWidth="2.5" />
          <circle cx="68" cy="58" r="7" fill="none" stroke="#2D3142" strokeWidth="2.5" />
          <path d="M59 58 H61" stroke="#2D3142" strokeWidth="2.5" />
          <path d="M52 71 Q60 77 68 71" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 106 C32 84, 88 84, 88 106 Z" fill="#5AA9E6" />
          <rect x="80" y="88" width="26" height="18" rx="3" fill="#FF7B6B" />
          <rect x="84" y="92" width="18" height="3" fill="#FFFFFF" />
        </g>
      );

    case "farmer":
      return (
        <g>
          <circle cx="60" cy="58" r="24" fill="#FFE6CE" />
          <ellipse cx="60" cy="42" rx="38" ry="8" fill="#E9C46A" />
          <path d="M42 42 C42 20, 78 20, 78 42 Z" fill="#F4D58D" />
          <rect x="42" y="36" width="36" height="5" fill="#E76F51" />
          <circle cx="52" cy="60" r="3.2" fill="#2D3142" />
          <circle cx="68" cy="60" r="3.2" fill="#2D3142" />
          <path d="M52 71 Q60 77 68 71" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 106 C32 86, 88 86, 88 106 Z" fill="#3A6EA5" />
          <rect x="46" y="86" width="5" height="20" fill="#2F5C8A" />
          <rect x="69" y="86" width="5" height="20" fill="#2F5C8A" />
        </g>
      );

    case "seed":
      return (
        <g>
          <ellipse cx="60" cy="98" rx="42" ry="14" fill="#8D6E63" />
          <ellipse cx="60" cy="64" rx="10" ry="15" fill="#A47148" stroke="#7A4E2D" strokeWidth="2.5" transform="rotate(20 60 64)" />
          <path d="M56 58 Q60 64 58 72" fill="none" stroke="#7A4E2D" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case "sprout":
      return (
        <g>
          <ellipse cx="60" cy="98" rx="42" ry="14" fill="#8D6E63" />
          <path d="M60 96 V54" stroke="#52B788" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="46" cy="52" rx="16" ry="8" fill="#6FCF97" transform="rotate(-25 46 52)" />
          <ellipse cx="74" cy="42" rx="16" ry="8" fill="#6FCF97" transform="rotate(25 74 42)" />
        </g>
      );

    case "trash-bin":
      return (
        <g>
          <path d="M38 44 H82 L78 100 Q78 105 73 105 H47 Q42 105 42 100 Z" fill="#5AA9E6" stroke="#3A7CA5" strokeWidth="3" />
          <rect x="32" y="34" width="56" height="10" rx="5" fill="#3A7CA5" />
          <rect x="52" y="27" width="16" height="8" rx="3" fill="#3A7CA5" />
          <path d="M52 54 V94 M60 54 V94 M68 54 V94" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      );

    case "rambutan":
      return (
        <g>
          <path d="M60 36 V24 M42 42 L34 32 M78 42 L86 32 M32 60 L20 56 M88 60 L100 56 M32 78 L20 84 M88 78 L100 84 M44 92 L38 102 M76 92 L82 102" stroke="#7BC043" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="64" r="28" fill="#E63946" stroke="#B3202D" strokeWidth="2.5" />
          <path d="M48 52 L44 46 M60 46 V38 M72 52 L76 46 M42 66 H34 M78 66 H86 M48 80 L44 86 M72 80 L76 86" stroke="#FF8A8A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="52" cy="56" rx="6" ry="4" fill="#FFFFFF" opacity="0.35" />
        </g>
      );

    case "salak":
      return (
        <g>
          <path d="M60 22 C86 44 90 82 60 104 C30 82 34 44 60 22 Z" fill="#8D5B3A" stroke="#5E3A22" strokeWidth="2.5" />
          <path d="M60 22 L56 12" stroke="#6B4423" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 48 Q60 56 72 48 M42 64 Q60 74 78 64 M46 80 Q60 90 74 80" fill="none" stroke="#C49A6C" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case "manggis":
      return (
        <g>
          <circle cx="60" cy="66" r="30" fill="#6A2C70" stroke="#3F1A44" strokeWidth="2.5" />
          <path d="M42 40 L60 30 L78 40 L70 48 L60 42 L50 48 Z" fill="#52B788" stroke="#2D6A4F" strokeWidth="2" />
          <ellipse cx="50" cy="62" rx="7" ry="5" fill="#FFFFFF" opacity="0.3" />
        </g>
      );

    case "becak":
      return (
        <g>
          <path d="M14 54 Q40 20 70 54 Z" fill="#FF7B6B" stroke="#C94A3C" strokeWidth="2.5" />
          <path d="M18 54 H66 V82 H18 Z" fill="#FFB703" stroke="#C98700" strokeWidth="2.5" />
          <circle cx="36" cy="92" r="14" fill="none" stroke="#2D3142" strokeWidth="4" />
          <circle cx="96" cy="92" r="14" fill="none" stroke="#2D3142" strokeWidth="4" />
          <path d="M66 80 L96 92 M66 70 L86 60 H100" fill="none" stroke="#2D3142" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="90" cy="46" r="8" fill="#FFE6CE" />
        </g>
      );

    case "bajaj":
      return (
        <g>
          <path d="M18 84 V58 Q18 36 42 36 H84 Q104 36 104 58 V84 Z" fill="#FF7B00" stroke="#C45A00" strokeWidth="2.5" />
          <path d="M32 58 V46 H62 V58 Z" fill="#CDEBFF" stroke="#C45A00" strokeWidth="2" />
          <path d="M72 58 V46 H92 Q98 46 98 58 Z" fill="#CDEBFF" stroke="#C45A00" strokeWidth="2" />
          <circle cx="36" cy="90" r="11" fill="#2D3142" />
          <circle cx="88" cy="90" r="11" fill="#2D3142" />
          <circle cx="36" cy="90" r="4" fill="#CBD5E1" />
          <circle cx="88" cy="90" r="4" fill="#CBD5E1" />
        </g>
      );

    case "kite":
      return (
        <g>
          <path d="M60 12 L92 48 H60 Z" fill="#FFD166" />
          <path d="M60 96 L28 48 H60 Z" fill="#4ECDC4" />
          <path d="M60 12 L92 48 L60 96 L28 48 Z" fill="none" stroke="#C94A3C" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 48 L60 12 V96 Z" fill="#FF7B6B" opacity="0.9" />
          <path d="M60 12 V96 M28 48 H92" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M60 96 Q50 104 60 108 Q70 112 60 116" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    default: {
      const emoji = (EMOJI_ILLUSTRATIONS as Record<string, string>)[id];
      if (emoji) {
        return (
          <text
            x="60"
            y="88"
            fontSize="78"
            textAnchor="middle"
            fontFamily="'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif"
          >
            {emoji}
          </text>
        );
      }
      return <circle cx="60" cy="60" r="32" fill="#FFD166" />;
    }
  }
}
