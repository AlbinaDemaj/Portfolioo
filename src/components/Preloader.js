import { useEffect, useState } from "react";
import { motion, animate, useReducedMotion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];
const greetings = ["Përshëndetje", "Hello", "Hallo", "Ciao", "Bonjour", "Albina Demaj"];

/* A counter runs to 100 while greetings cycle, then the curtain lifts. */
const Preloader = ({ onDone }) => {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const duration = reduce ? 0.3 : 2.1;
    const controls = animate(0, 100, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, reduce ? 0 : 250),
    });
    const step = (duration * 1000) / greetings.length;
    const timer = setInterval(() => setWord((w) => Math.min(w + 1, greetings.length - 1)), step);
    return () => {
      controls.stop();
      clearInterval(timer);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-coal px-5 py-6 sm:px-10 sm:py-8"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 1, ease } }}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow text-paper/50">Portfolio — 2026</span>
        <span className="eyebrow text-paper/50">Prishtinë, XK</span>
      </div>

      <div className="flex items-center justify-center">
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-4 font-display text-4xl font-medium tracking-tight text-paper sm:text-6xl"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-ember" />
          {greetings[word]}
        </motion.span>
      </div>

      <div className="flex items-end justify-between">
        <span className="eyebrow max-w-[12rem] text-paper/40">Loading selected work</span>
        <span className="font-display text-[22vw] font-semibold leading-[0.75] tracking-tightest text-paper sm:text-[14vw]">
          {count}
          <span className="text-ember">%</span>
        </span>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 h-[3px] bg-ember"
        style={{ width: `${count}%` }}
      />
    </motion.div>
  );
};

export default Preloader;
