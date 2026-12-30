
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  MailOpen,
  ArrowRight,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function BirthdayLetter({
  onBack,
  isPlaying,
  onToggleMusic,
}) {
  const [stage, setStage] = useState("envelope");

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 px-4 py-16">
      {/* Floating decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(14)].map((_, index) => (
          <motion.div
            key={index}
            className="absolute text-pink-300/60"
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 0.8, 0],
              x: [0, 25, -15, 0],
            }}
            transition={{
              duration: 9 + index % 5,
              repeat: Infinity,
              delay: index * 0.45,
            }}
            style={{
              left: `${(index * 19) % 100}%`,
              fontSize: `${18 + (index % 3) * 8}px`,
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Music control */}
      <button
        onClick={onToggleMusic}
        className="absolute right-5 top-5 z-30 flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-md backdrop-blur hover:scale-105"
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        {isPlaying ? "Music On" : "Music Off"}
      </button>

      <div className="relative z-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {stage === "envelope" && (
            <motion.section
              key="envelope"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <Sparkles className="mx-auto mb-4 text-pink-500" size={30} />

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-pink-500">
                One Last Thing
              </p>

              <h1 className="mb-4 text-3xl font-extrabold text-pink-600 sm:text-5xl">
                A Letter For Surma
              </h1>

              <p className="mx-auto mb-10 max-w-md leading-relaxed text-rose-800/80">
                Some feelings are too special to be expressed in ordinary
                words. So I wrote you a little letter. ❤️
              </p>

              <motion.button
                onClick={() => setStage("letter")}
                whileHover={{ y: -8, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group mx-auto block w-full max-w-sm"
              >
                {/* Envelope */}
                <div className="relative mx-auto h-52 w-full max-w-[310px] overflow-hidden rounded-xl border border-pink-200 bg-gradient-to-br from-pink-300 to-rose-400 shadow-2xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/70 bg-white/30 text-white shadow-lg">
                      <Heart size={34} fill="currentColor" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[115px] border-l-[155px] border-r-[155px] border-b-rose-500 border-l-transparent border-r-transparent" />

                  <div className="absolute left-1/2 top-5 -translate-x-1/2 text-center text-white">
                    <p className="text-xs font-semibold uppercase tracking-widest">
                      To My Sister
                    </p>
                    <p className="mt-1 text-2xl font-bold">Surma ❤️</p>
                  </div>
                </div>

                <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-3.5 font-bold text-white shadow-lg transition group-hover:shadow-xl">
                  <MailOpen size={19} />
                  Open Your Letter
                </span>
              </motion.button>

              <p className="mt-5 text-sm text-rose-700/60">
                Made with love, especially for you.
              </p>
            </motion.section>
          )}

          {stage === "letter" && (
            <motion.section
              key="letter"
              initial={{ opacity: 0, y: 35, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65 }}
              className="rounded-2xl border border-rose-200 bg-[#fffdf8] p-6 shadow-2xl sm:p-10"
            >
              <div className="mb-7 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                  <Heart size={27} fill="currentColor" />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-pink-500">
                  A Letter From Your Brother
                </p>

                <h2 className="mt-3 text-3xl font-bold text-rose-700 sm:text-4xl">
                  Dear Surma,
                </h2>
              </div>

              <div className="space-y-5 text-[15px] leading-8 text-gray-700 sm:text-base">
                <p>
                  Happy Birthday, my dear sister! ❤️
                </p>

                <p>
                  I may not always say it, but having you as my sister is
                  one of the beautiful blessings in my life. You bring
                  happiness, laughter and countless special moments in my life.
                </p>

                <p>
                  I wish you a life full of happiness, good health,
                  confidence and success. May you always have the courage
                  to follow your dreams, the strength to overcome every
                  challenge and a reason to smile every single day.
                </p>

                <p>
                  No matter how much time passes or how life changes,
                  remember that your brother will always be cheering for
                  you. Keep being yourself, keep shining and never forget
                  how special you are.
                </p>

                <p className="font-semibold text-rose-600">
                  I hope this little surprise brings a big smile to your
                  face. You deserve all the beautiful things in this world.
                </p>
              </div>

              <div className="mt-8 border-t border-rose-100 pt-6 text-right">
                <p className="font-serif text-lg italic text-rose-600">
                  With lots of love,
                </p>
                <p className="mt-1 text-xl font-extrabold text-pink-600">
                  Your Brother ❤️
                </p>
              </div>

              <button
                onClick={() => setStage("closing")}
                className="mx-auto mt-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 font-bold text-white shadow-lg transition hover:scale-105"
              >
                One Last Surprise
                <ArrowRight size={19} />
              </button>
            </motion.section>
          )}

          {stage === "closing" && (
            <motion.section
              key="closing"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="py-10 text-center"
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
                className="mb-8 text-7xl"
              >
                💖
              </motion.div>

              <div className="mb-4 flex items-center justify-center gap-2 text-pink-500">
                <Sparkles />
                <span className="text-sm font-bold uppercase tracking-[0.25em]">
                  Forever Special
                </span>
                <Sparkles />
              </div>

              <h1 className="mb-5 text-4xl font-extrabold leading-tight text-pink-600 sm:text-6xl">
                Keep Smiling,
                <br />
                Surma!
              </h1>

              <p className="mx-auto mb-8 max-w-md text-lg leading-relaxed text-rose-800/80">
                This little website may end here, but my wishes and love
                for you will never end. Happy Birthday once again! ❤️
              </p>

              <div className="mb-9 flex justify-center gap-3 text-2xl">
                <span>🌸</span>
                <span>🎂</span>
                <span>💗</span>
                <span>🎉</span>
                <span>🌸</span>
              </div>

              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-pink-300 bg-white/80 px-6 py-3 font-semibold text-pink-600 shadow-md transition hover:scale-105"
              >
                <RotateCcw size={17} />
                Revisit Birthday Surprise
              </button>

              <p className="mt-8 text-xs font-medium tracking-widest text-rose-500/60">
                MADE BY YOUR BROTHER ❤️
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
