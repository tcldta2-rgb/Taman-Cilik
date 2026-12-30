"use client";

import React, { useMemo, useRef, useState } from "react";
import { Volume2, RotateCcw, Sparkles } from "lucide-react";
import { TraceConfig } from "@/types/curriculum";
import { Illustration } from "@/components/illustrations/Illustration";
import { GameFeedbackBanner } from "@/components/games/GameFeedbackBanner";
import { useAudio } from "@/context/AudioContext";

interface TraceShapeGameProps {
  config: TraceConfig;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  hintText?: string;
  onAttempt: (isCorrect: boolean) => void;
  onComplete: () => void;
}

interface Point {
  x: number;
  y: number;
}

function getPathGeometry(pathType: TraceConfig["pathType"]): {
  d: string;
  checkpoints: Point[];
} {
  switch (pathType) {
    case "line-horizontal":
      return {
        d: "M 45 110 L 275 110",
        checkpoints: [
          { x: 45, y: 110 },
          { x: 102, y: 110 },
          { x: 160, y: 110 },
          { x: 218, y: 110 },
          { x: 275, y: 110 },
        ],
      };
    case "line-vertical":
      return {
        d: "M 160 30 L 160 190",
        checkpoints: [
          { x: 160, y: 30 },
          { x: 160, y: 70 },
          { x: 160, y: 110 },
          { x: 160, y: 150 },
          { x: 160, y: 190 },
        ],
      };
    case "zigzag":
      return {
        d: "M 40 165 L 100 55 L 160 165 L 220 55 L 280 165",
        checkpoints: [
          { x: 40, y: 165 },
          { x: 100, y: 55 },
          { x: 160, y: 165 },
          { x: 220, y: 55 },
          { x: 280, y: 165 },
        ],
      };
    case "wave":
      return {
        d: "M 40 110 Q 80 40 120 110 T 200 110 T 280 110",
        checkpoints: [
          { x: 40, y: 110 },
          { x: 80, y: 75 },
          { x: 120, y: 110 },
          { x: 160, y: 145 },
          { x: 200, y: 110 },
          { x: 240, y: 75 },
          { x: 280, y: 110 },
        ],
      };
    case "circle":
      return {
        d: "M 160 35 A 75 75 0 1 1 159.9 35 Z",
        checkpoints: [
          { x: 160, y: 35 },
          { x: 235, y: 110 },
          { x: 160, y: 185 },
          { x: 85, y: 110 },
          { x: 160, y: 35 },
        ],
      };
    case "square":
      return {
        d: "M 90 40 H 230 V 180 H 90 Z",
        checkpoints: [
          { x: 90, y: 40 },
          { x: 230, y: 40 },
          { x: 230, y: 180 },
          { x: 90, y: 180 },
          { x: 90, y: 40 },
        ],
      };
    case "triangle":
      return {
        d: "M 160 35 L 245 180 L 75 180 Z",
        checkpoints: [
          { x: 160, y: 35 },
          { x: 245, y: 180 },
          { x: 75, y: 180 },
          { x: 160, y: 35 },
        ],
      };
    case "number-1":
      return {
        d: "M 135 60 L 165 35 V 185",
        checkpoints: [
          { x: 135, y: 60 },
          { x: 165, y: 35 },
          { x: 165, y: 110 },
          { x: 165, y: 185 },
        ],
      };
    case "number-2":
      return {
        d: "M 115 65 Q 160 20 200 65 Q 205 110 115 180 H 210",
        checkpoints: [
          { x: 115, y: 65 },
          { x: 160, y: 40 },
          { x: 200, y: 70 },
          { x: 155, y: 130 },
          { x: 115, y: 180 },
          { x: 210, y: 180 },
        ],
      };
    case "number-3":
      return {
        d: "M 120 45 Q 205 35 195 85 Q 190 110 145 110 Q 205 115 195 160 Q 185 195 115 175",
        checkpoints: [
          { x: 120, y: 45 },
          { x: 190, y: 65 },
          { x: 150, y: 110 },
          { x: 195, y: 150 },
          { x: 120, y: 175 },
        ],
      };
    case "line-diagonal-up":
      return {
        d: "M 50 175 L 270 45",
        checkpoints: [
          { x: 50, y: 175 },
          { x: 105, y: 142 },
          { x: 160, y: 110 },
          { x: 215, y: 77 },
          { x: 270, y: 45 },
        ],
      };
    case "line-diagonal-down":
      return {
        d: "M 50 45 L 270 175",
        checkpoints: [
          { x: 50, y: 45 },
          { x: 105, y: 78 },
          { x: 160, y: 110 },
          { x: 215, y: 143 },
          { x: 270, y: 175 },
        ],
      };
    case "arch":
      return {
        d: "M 45 175 Q 160 0 275 175",
        checkpoints: [
          { x: 45, y: 175 },
          { x: 102, y: 106 },
          { x: 160, y: 88 },
          { x: 218, y: 106 },
          { x: 275, y: 175 },
        ],
      };
    case "letter-v":
      return {
        d: "M 90 40 L 160 180 L 230 40",
        checkpoints: [
          { x: 90, y: 40 },
          { x: 125, y: 110 },
          { x: 160, y: 180 },
          { x: 195, y: 110 },
          { x: 230, y: 40 },
        ],
      };
    case "letter-z":
      return {
        d: "M 100 45 H 220 L 100 175 H 220",
        checkpoints: [
          { x: 100, y: 45 },
          { x: 160, y: 45 },
          { x: 220, y: 45 },
          { x: 160, y: 110 },
          { x: 100, y: 175 },
          { x: 160, y: 175 },
          { x: 220, y: 175 },
        ],
      };
    case "letter-l":
      return {
        d: "M 120 35 V 175 H 220",
        checkpoints: [
          { x: 120, y: 35 },
          { x: 120, y: 105 },
          { x: 120, y: 175 },
          { x: 170, y: 175 },
          { x: 220, y: 175 },
        ],
      };
    case "maze-s":
      return {
        d: "M 50 45 H 270 V 110 H 50 V 175 H 270",
        checkpoints: [
          { x: 50, y: 45 },
          { x: 160, y: 45 },
          { x: 270, y: 45 },
          { x: 270, y: 110 },
          { x: 160, y: 110 },
          { x: 50, y: 110 },
          { x: 50, y: 175 },
          { x: 160, y: 175 },
          { x: 270, y: 175 },
        ],
      };
    case "connect-dots":
    default:
      return {
        d: "M 60 160 L 110 60 L 160 140 L 210 55 L 260 155",
        checkpoints: [
          { x: 60, y: 160 },
          { x: 110, y: 60 },
          { x: 160, y: 140 },
          { x: 210, y: 55 },
          { x: 260, y: 155 },
        ],
      };
  }
}

export function TraceShapeGame({
  config,
  feedbackCorrect,
  hintText,
  onAttempt,
  onComplete,
}: TraceShapeGameProps) {
  const { speak, playSuccess, playTap } = useAudio();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const geometry = useMemo(() => getPathGeometry(config.pathType), [config.pathType]);

  const [reachedCount, setReachedCount] = useState(0);
  const [strokePoints, setStrokePoints] = useState<Point[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const strokeColor = config.color || "#3BB273";

  const clientToSvg = (clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 320,
      y: ((clientY - rect.top) / rect.height) * 220,
    };
  };

  const advanceCheckpointIfNear = (pt: Point) => {
    if (completed) return;
    const target = geometry.checkpoints[reachedCount];
    if (!target) return;
    const dist = Math.hypot(pt.x - target.x, pt.y - target.y);
    if (dist <= 36) {
      playTap();
      const nextCount = reachedCount + 1;
      setReachedCount(nextCount);
      if (nextCount >= geometry.checkpoints.length) {
        setCompleted(true);
        setIsDrawing(false);
        onAttempt(true);
        playSuccess();
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1400);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (completed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDrawing(true);
    const pt = clientToSvg(e.clientX, e.clientY);
    if (pt) {
      setStrokePoints((prev) => [...prev, pt]);
      advanceCheckpointIfNear(pt);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing || completed) return;
    const pt = clientToSvg(e.clientX, e.clientY);
    if (pt) {
      setStrokePoints((prev) => [...prev.slice(-140), pt]);
      advanceCheckpointIfNear(pt);
    }
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  const handleTapDot = (index: number) => {
    if (completed) return;
    if (index === reachedCount) {
      playTap();
      const nextCount = reachedCount + 1;
      setReachedCount(nextCount);
      if (nextCount >= geometry.checkpoints.length) {
        setCompleted(true);
        onAttempt(true);
        playSuccess();
        speak(feedbackCorrect);
        setTimeout(() => onComplete(), 1400);
      }
    }
  };

  const handleReset = () => {
    if (completed) return;
    playTap();
    setReachedCount(0);
    setStrokePoints([]);
  };

  const freehandPolyline = strokePoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const connectedDonePoints = geometry.checkpoints
    .slice(0, reachedCount)
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 mb-2">
        <button
          type="button"
          onClick={() => speak(config.question)}
          className="tactile-btn bg-[#3BB273] text-white p-3 cursor-pointer shrink-0"
          aria-label="Dengarkan instruksi"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2D3142] text-center">
          {config.question}
        </h2>
      </div>

      <p className="text-sm sm:text-base font-bold text-[#5C6378] mb-4">
        Usap garis putus-putus atau ketuk bintang nomor secara berurutan! ({reachedCount}/
        {geometry.checkpoints.length})
      </p>

      <div className="relative w-full max-w-xl rounded-3xl bg-white border-4 border-[#8CE0B5] p-3 sm:p-5 shadow-md">
        {config.startIllustration && (
          <div className="absolute left-3 top-3 pointer-events-none opacity-90">
            <Illustration id={config.startIllustration} size={46} />
          </div>
        )}
        {config.endIllustration && (
          <div className="absolute right-3 bottom-3 pointer-events-none opacity-90">
            <Illustration id={config.endIllustration} size={46} />
          </div>
        )}

        <svg
          ref={svgRef}
          viewBox="0 0 320 220"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-auto touch-none cursor-crosshair select-none"
        >
          {/* Guide Path */}
          <path
            d={geometry.d}
            fill="none"
            stroke="#D8E2EC"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={geometry.d}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Connected Progress Path */}
          {reachedCount > 1 && (
            <polyline
              points={connectedDonePoints}
              fill="none"
              stroke={strokeColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          )}

          {/* Freehand Finger Trail */}
          {strokePoints.length > 1 && (
            <polyline
              points={freehandPolyline}
              fill="none"
              stroke="#FFD166"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
          )}

          {/* Checkpoints */}
          {geometry.checkpoints.map((pt, idx) => {
            const isDone = idx < reachedCount;
            const isNext = idx === reachedCount;
            return (
              <g
                key={idx}
                onClick={() => handleTapDot(idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isNext ? 20 : 15}
                  fill={isDone ? strokeColor : isNext ? "#FFD166" : "#FFFFFF"}
                  stroke={isDone ? "#FFFFFF" : isNext ? "#FF7B6B" : "#94A3B8"}
                  strokeWidth="3.5"
                />
                <text
                  x={pt.x}
                  y={pt.y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="bold"
                  fill={isDone ? "#FFFFFF" : "#2D3142"}
                >
                  {isDone ? "★" : idx + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {!completed && reachedCount > 0 && (
        <button
          type="button"
          onClick={handleReset}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#5C6378] hover:text-[#2D3142] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Ulangi garis
        </button>
      )}

      {completed && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E8FAF0] border-2 border-[#4ECDC4] px-5 py-2 text-lg font-extrabold text-[#1B4332]">
          <Sparkles className="w-5 h-5 text-[#2FB7AE]" /> {feedbackCorrect}
        </div>
      )}

      {!completed && hintText && (
        <GameFeedbackBanner status="idle" message="" hint={hintText} />
      )}
    </div>
  );
}
