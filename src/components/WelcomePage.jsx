
"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Gift, Sparkles } from "lucide-react";
import BirthdaySurprise from "./BirthdaySurprise";

export default function WelcomePage() {
  const [showSurprise, setShowSurprise] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const handleOpenSurprise = async () => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.35;

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Music could not start:", error);
      }
    }

    setShowSurprise(true);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Music could not start:", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/surma-birthday.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {!showSurprise ? (
          <motion.main
            key="welcome"
            exit={{
              opacity: 0,
              scale: 1.2,
              filter: "blur(15px)",
            }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-5"
          >
            {/* Floating Heart */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-[10%] top-[15%] text-pink-400"
            >
              <Heart size={35} fill="currentColor" />
            </motion.div>

            {/* Floating Sparkles */}
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute right-[12%] top-[25%] text-purple-400"
            >
              <Sparkles size={40} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative z-10 w-full max-w-xl rounded-3xl border border-white/70 bg-white/60 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6 flex justify-center text-pink-500"
              >
                <Gift size={65} />
              </motion.div>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
                A Little Surprise For You
              </p>

              <h1 className="mb-5 text-4xl font-bold leading-tight text-rose-700 sm:text-5xl">
                Hey Surma!
                <br />
                Something Special Awaits!
              </h1>

              <p className="mx-auto mb-8 max-w-md text-base leading-7 text-gray-600">
                Dear Surma, someone has prepared a little
                surprise just for you. Open it and discover
                something beautiful!
              </p>

              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenSurprise}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 font-semibold text-white shadow-lg shadow-pink-300/50"
              >
                <Heart size={20} fill="white" />
                Open Your Surprise
              </motion.button>

              <p className="mt-7 text-xs text-gray-400">
                Made with love for my dearest sister ❤️
              </p>
            </motion.div>
          </motion.main>
        ) : (
          <motion.div
            key="surprise"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <BirthdaySurprise
              isPlaying={isPlaying}
              onToggleMusic={toggleMusic}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
