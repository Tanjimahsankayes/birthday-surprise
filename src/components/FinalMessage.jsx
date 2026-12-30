
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Gift,
  Volume2,
  VolumeX,
  Mail,
} from "lucide-react";

import BirthdayLetter from "./BirthdayLetter";

export default function FinalMessage({
  onBack,
  isPlaying,
  onToggleMusic,
}) {
  const [showLetter, setShowLetter] = useState(false);

  if (showLetter) {
    return (
      <BirthdayLetter
        onBack={() => setShowLetter(false)}
        isPlaying={isPlaying}
        onToggleMusic={onToggleMusic}
      />
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-4 py-16">
      {/* Floating hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, index) => (
          <motion.div
            key={index}
            className="absolute text-pink-300/60"
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 0],
              x: [0, 25, -20, 0],
            }}
            transition={{
              duration: 8 + index % 5,
              repeat: Infinity,
              delay: index * 0.4,
            }}
            style={{
              left: `${(index * 13) % 100}%`,
              fontSize: `${18 + (index % 3) * 10}px`,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Music control */}
      <button
        onClick={onToggleMusic}
        className="absolute right-5 top-5 z-20 flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-md backdrop-blur hover:scale-105"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {isPlaying ? "Music On" : "Music Off"}
      </button>

      <AnimatePresence>
        <motion.section
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/80 bg-white/70 p-7 text-center shadow-2xl backdrop-blur-xl sm:p-12"
        >
          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="mb-6 flex justify-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-400 text-white shadow-xl">
              <Gift size={48} />
            </div>
          </motion.div>

          <div className="mb-4 flex items-center justify-center gap-2 text-pink-500">
            <Sparkles size={20} />
            <span className="text-sm font-bold uppercase tracking-[0.2em]">
              Today Is Your Day
            </span>
            <Sparkles size={20} />
          </div>

          <h1 className="mb-5 text-4xl font-extrabold text-pink-600 sm:text-6xl">
            Happy Birthday
            <br />
            Surma! ❤️
          </h1>

          <div className="mx-auto mb-7 max-w-lg space-y-4 leading-relaxed text-rose-900/80">
            <p className="text-lg font-medium">
              Dear Surma,
            </p>

            <p>
              You are not just my sister, you are a beautiful part of my
              life. I hope your life is always filled with happiness,
              success, laughter and endless beautiful moments.
            </p>

            <p>
              May all your dreams come true. Keep smiling, keep shining
              and always be the amazing person you are.
            </p>

            <p className="font-bold text-pink-600">
              Lots of love from your brother. ❤️
            </p>
          </div>

          <div className="mb-8 flex justify-center gap-3 text-pink-400">
            <Heart fill="currentColor" size={20} />
            <Sparkles size={20} />
            <Heart fill="currentColor" size={20} />
          </div>

          <button
            onClick={() => setShowLetter(true)}
            className="mx-auto mb-4 flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-4 font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
          >
            <Mail size={20} />
            Open Your Birthday Letter
          </button>

          <button
            onClick={onBack}
            className="rounded-full border border-pink-300 bg-white/80 px-6 py-3 font-semibold text-pink-600 transition hover:bg-pink-50"
          >
            Revisit Memories ❤️
          </button>
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
