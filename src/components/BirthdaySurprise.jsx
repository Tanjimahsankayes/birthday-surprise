
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Heart,
  Sparkles,
  Star,
  ArrowRight,
  Volume2,
  VolumeX,
} from "lucide-react";

import MemoryGallery from "./MemoryGallery";

export default function BirthdaySurprise({
  isPlaying,
  onToggleMusic,
}) {
  const [showGallery, setShowGallery] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!showGallery ? (
        <motion.main
          key="birthday"
          exit={{
            opacity: 0,
            scale: 0.9,
            filter: "blur(10px)",
          }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 px-5 py-16"
        >
          {/* Music Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onToggleMusic}
            className="absolute right-5 top-5 z-20 flex items-center gap-2 rounded-full border border-white bg-white/70 px-4 py-3 text-pink-600 shadow-lg backdrop-blur-md"
          >
            {isPlaying ? (
              <Volume2 size={20} />
            ) : (
              <VolumeX size={20} />
            )}

            <span className="text-sm">
              {isPlaying ? "Music On" : "Music Off"}
            </span>
          </motion.button>

          {/* Background Decorations */}
          {[0, 1, 2, 3].map((item) => (
            <motion.div
              key={item}
              animate={{
                y: [0, -25, 0],
                rotate: [0, 15, -15, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 4 + item,
                repeat: Infinity,
                delay: item * 0.4,
              }}
              className="absolute text-pink-400"
              style={{
                left: `${10 + item * 25}%`,
                top: `${15 + (item % 2) * 65}%`,
              }}
            >
              {item % 2 === 0 ? (
                <Heart size={30} fill="currentColor" />
              ) : (
                <Sparkles size={35} />
              )}
            </motion.div>
          ))}

          {/* Birthday Heading */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative z-10 mb-8 text-center"
          >
            <div className="mb-4 flex justify-center gap-3 text-pink-500">
              <Star fill="currentColor" />
              <Sparkles size={30} />
              <Star fill="currentColor" />
            </div>

            <h1 className="text-4xl font-extrabold text-rose-600 sm:text-6xl">
              Happy Birthday!
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-4 text-lg text-rose-500 sm:text-xl"
            >
              Dear Surma, today is all about you ❤️
            </motion.p>
          </motion.div>

          {/* Special Picture */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              rotate: -10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              delay: 0.8,
              duration: 1.5,
              type: "spring",
              stiffness: 100,
            }}
            className="relative z-10"
          >
            <div className="rounded-[30px] border-[8px] border-white bg-white p-2 shadow-2xl shadow-pink-300/50">
              <img
                src="/images/birthday-person.jpg"
                alt="Surma - Birthday Girl"
                className="h-[350px] w-[280px] rounded-2xl object-cover sm:h-[450px] sm:w-[350px]"
              />
            </div>

            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -right-5 -top-5 rounded-full bg-white p-3 text-pink-500 shadow-lg"
            >
              <Heart fill="currentColor" size={28} />
            </motion.div>
          </motion.div>

          {/* Birthday Message */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="relative z-10 mt-8 text-center text-lg font-medium text-rose-600"
          >
            You deserve all the happiness in the world! 💖
          </motion.p>

          {/* Continue Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGallery(true)}
            className="relative z-10 mt-8 flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 font-semibold text-white shadow-xl shadow-pink-300/50"
          >
            Explore Our Memories
            <ArrowRight size={20} />
          </motion.button>
        </motion.main>
      ) : (
        <motion.div
          key="gallery"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <MemoryGallery
            isPlaying={isPlaying}
            onToggleMusic={onToggleMusic}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
