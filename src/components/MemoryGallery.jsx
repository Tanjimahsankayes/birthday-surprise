
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
  Volume2,
  VolumeX,
} from "lucide-react";

import BirthdayCake from "./BirthdayCake";
import FinalMessage from "./FinalMessage";

const memories = [
  {
    image: "/images/memory-1.jpg",
    title: "A Beautiful Smile ❤️",
    message:
      "Your smile has a magical way of making everything around you brighter.",
    date: "A precious moment",
  },
  {
    image: "/images/memory-2.jpg",
    title: "Precious Moments ✨",
    message:
      "Some moments become memories that we wish could last forever.",
    date: "Unforgettable memories",
  },
  {
    image: "/images/memory-3.jpg",
    title: "Stay Beautiful 🌸",
    message:
      "Never stop being the wonderful person you are. The world needs your light.",
    date: "Always special",
  },
  {
    image: "/images/memory-4.jpg",
    title: "A New Chapter 💖",
    message:
      "May this new year of your life bring endless happiness, love and beautiful surprises.",
    date: "A new beginning",
  },
];

export default function MemoryGallery({
  isPlaying,
  onToggleMusic,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCake, setShowCake] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const currentMemory = memories[currentIndex];

  const nextMemory = () => {
    if (currentIndex < memories.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowCake(true);
    }
  };

  const previousMemory = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (showFinal) {
    return (
      <FinalMessage
        isPlaying={isPlaying}
        onToggleMusic={onToggleMusic}
        onBack={() => setShowFinal(false)}
      />
    );
  }

  if (showCake) {
    return (
      <BirthdayCake
        isPlaying={isPlaying}
        onToggleMusic={onToggleMusic}
        onComplete={() => setShowFinal(true)}
      />
    );
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-4 py-12">

      {/* Music button */}
      <button
        onClick={onToggleMusic}
        className="absolute right-5 top-5 z-20 flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-md backdrop-blur transition hover:scale-105"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {isPlaying ? "Music On" : "Music Off"}
      </button>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="mb-3 flex items-center justify-center gap-2 text-pink-500">
          <Camera size={20} />
          <span className="text-sm font-bold uppercase tracking-[0.2em]">
            Our Beautiful Memories
          </span>
          <Heart size={20} />
        </div>

        <h1 className="text-3xl font-extrabold text-pink-600 sm:text-5xl">
          Moments To Remember
        </h1>

        <p className="mt-3 text-rose-800/70">
          Every picture tells a beautiful story. ❤️
        </p>
      </motion.div>

      {/* Memory Card */}
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 80, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -80, rotate: -3 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white bg-white p-4 shadow-2xl"
          >
            <div className="relative overflow-hidden rounded-xl bg-pink-100">
              <img
                src={currentMemory.image}
                alt={currentMemory.title}
                className="h-[350px] w-full object-cover"
              />

              <div className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-pink-600 shadow">
                {currentIndex + 1} / {memories.length}
              </div>
            </div>

            <div className="px-2 pb-3 pt-5 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-pink-400">
                {currentMemory.date}
              </p>

              <h2 className="mb-3 text-2xl font-bold text-pink-600">
                {currentMemory.title}
              </h2>

              <p className="leading-relaxed text-gray-600">
                {currentMemory.message}
              </p>

              <div className="mt-4 flex justify-center gap-2 text-pink-400">
                <Heart size={17} fill="currentColor" />
                <Sparkles size={17} />
                <Heart size={17} fill="currentColor" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-7 flex items-center justify-between gap-4">
          <button
            onClick={previousMemory}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 rounded-full border border-pink-300 bg-white px-5 py-3 font-semibold text-pink-600 transition hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={19} />
            Previous
          </button>

          <div className="flex gap-2">
            {memories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to memory ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === index
                    ? "w-7 bg-pink-500"
                    : "w-2.5 bg-pink-200"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextMemory}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
          >
            {currentIndex === memories.length - 1 ? (
              <>
                Cake Time <Heart size={17} />
              </>
            ) : (
              <>
                Next <ChevronRight size={19} />
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
