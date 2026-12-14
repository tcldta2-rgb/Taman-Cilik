"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Lightbulb } from "lucide-react";

interface GameFeedbackBannerProps {
  status: "idle" | "correct" | "retry";
  message: string;
  hint?: string;
}

export function GameFeedbackBanner({
  status,
  message,
  hint,
}: GameFeedbackBannerProps) {
  return (
    <AnimatePresence mode="wait">
      {status !== "idle" && (
        <motion.div
          key={`${status}-${message}`}
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          className={`mx-auto mt-4 max-w-xl rounded-3xl border-3 px-5 py-3.5 text-center shadow-md ${
            status === "correct"
              ? "bg-[#E8FAF0] border-[#4ECDC4] text-[#1B4332]"
              : "bg-[#FFF8E1] border-[#FFD166] text-[#6B4E00]"
          }`}
        >
          <div className="flex items-center justify-center gap-2 text-lg sm:text-xl font-extrabold">
            {status === "correct" ? (
              <Sparkles className="w-6 h-6 text-[#2FB7AE] shrink-0" />
            ) : (
              <Lightbulb className="w-6 h-6 text-[#F4A261] shrink-0" />
            )}
            <span>{message}</span>
          </div>
          {status === "retry" && hint && (
            <p className="mt-1 text-sm sm:text-base font-bold opacity-85">
              Petunjuk: {hint}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
