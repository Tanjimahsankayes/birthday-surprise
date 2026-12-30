
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Heart,
  Sparkles,
  Gift,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function BirthdayCake({
  onComplete,
  isPlaying,
  onToggleMusic,
}) {
  const [isBlown, setIsBlown] = useState(false);

  const blowCandle = () => {
    if (isBlown) return;

    setIsBlown(true);

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#f472b6", "#c084fc", "#facc15", "#fb7185"],
    });
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-4 py-12 text-center">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/60"
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 0],
              x: [0, 30, -20, 0],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${(i * 17) % 100}%`,
              fontSize: `${18 + (i % 3) * 10}px`,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Music control */}
      <button
        onClick={onToggleMusic}
        className="absolute right-5 top-5 z-20 flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-md backdrop-blur transition hover:scale-105"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {isPlaying ? "Music On" : "Music Off"}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <div className="mb-3 flex items-center justify-center gap-2 text-pink-500">
          <Sparkles size={20} />
          <p className="text-sm font-bold uppercase tracking-[0.25em]">
            A Special Moment
          </p>
          <Sparkles size={20} />
        </div>

        <h1 className="mb-3 text-4xl font-extrabold text-pink-600 sm:text-5xl">
          Make a Wish, Surma!
        </h1>

        <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-rose-800/80 sm:text-lg">
          A special cake for a very special person.
          Close your eyes, make a beautiful wish, and let your dreams come true. ❤️
        </p>

        {/* Birthday Cake */}
        <div className="relative mx-auto mb-8 flex h-[310px] w-full max-w-[350px] flex-col items-center justify-end">

          {/* Candle */}
          <div className="relative z-20 mb-[-2px] flex flex-col items-center">
            <AnimatePresence>
              {!isBlown && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: 1,
                    scale: [1, 1.15, 0.9, 1],
                    rotate: [-5, 5, -5],
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                  }}
                  className="mb-1 h-7 w-5 rounded-full bg-gradient-to-t from-orange-500 via-yellow-300 to-white shadow-[0_0_25px_8px_rgba(251,191,36,0.6)]"
                />
              )}
            </AnimatePresence>

            <div className="relative h-16 w-5 overflow-hidden rounded-t-md bg-gradient-to-r from-pink-400 via-white to-pink-400 shadow-md">
              <div className="absolute inset-0 flex justify-center">
                <div className="h-full w-1 rotate-12 bg-pink-300/70" />
              </div>
            </div>
          </div>

          {/* Cake top */}
          <div className="relative z-10 h-16 w-64 rounded-t-[50%] border-b-4 border-pink-300 bg-gradient-to-b from-pink-200 to-pink-400 shadow-lg sm:w-72">
            <div className="absolute inset-x-5 top-5 flex justify-around text-xl">
              <span>🍓</span>
              <span>🍒</span>
              <span>🍓</span>
              <span>🍒</span>
            </div>
          </div>

          {/* Cake middle */}
          <div className="relative z-10 h-20 w-72 rounded-b-2xl rounded-t-lg border-b-8 border-pink-500 bg-gradient-to-b from-pink-300 to-rose-400 shadow-xl sm:w-80">
            <div className="absolute -top-2 left-0 flex w-full justify-around">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="h-7 w-5 rounded-b-full bg-pink-100"
                />
              ))}
            </div>

            <div className="mt-7 flex justify-center gap-3 text-xl">
              <span>💗</span>
              <span>✨</span>
              <span>💗</span>
            </div>
          </div>

          {/* Cake bottom */}
          <div className="relative z-10 h-20 w-80 rounded-b-2xl border-b-8 border-purple-400 bg-gradient-to-b from-purple-300 to-purple-500 shadow-2xl sm:w-[350px]">
            <div className="absolute -top-2 left-0 flex w-full justify-around">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="h-7 w-5 rounded-b-full bg-purple-100"
                />
              ))}
            </div>

            <p className="mt-7 text-center text-xl font-bold text-white drop-shadow">
              Happy Birthday!
            </p>
          </div>

          {/* Cake plate */}
          <div className="relative z-0 -mt-1 h-4 w-[350px] rounded-[50%] border-b-4 border-gray-300 bg-gradient-to-b from-white to-gray-200 shadow-xl" />
        </div>

        <AnimatePresence mode="wait">
          {!isBlown ? (
            <motion.div
              key="before"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <p className="mb-5 font-medium text-rose-700">
                Click the candle and blow out your birthday wish! 🕯️
              </p>

              <button
                onClick={blowCandle}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3.5 font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
              >
                <Heart size={19} />
                Blow Out the Candle
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-center gap-2 text-2xl font-extrabold text-pink-600">
                <Sparkles />
                Your Wish Is Made!
                <Sparkles />
              </div>

              <p className="text-rose-800">
                May every little dream in your heart come true, Surma. ❤️
              </p>

              <button
                onClick={onComplete}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3.5 font-bold text-white shadow-lg transition hover:scale-105"
              >
                <Gift size={19} />
                See Your Final Surprise
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
