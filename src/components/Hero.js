import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import Magnetic from "./fx/Magnetic";

const ease = [0.22, 1, 0.36, 1];

const Letters = ({ word, ready, delay = 0 }) => (
  <span className="inline-flex overflow-hidden pb-[0.04em]" aria-hidden>
    {word.split("").map((char, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: "105%" }}
        animate={{ y: ready ? "0%" : "105%" }}
        transition={{ duration: 1.2, ease, delay: delay + i * 0.05 }}
      >
        {char}
      </motion.span>
    ))}
  </span>
);

const fadeUp = (ready, delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
  transition: { duration: 1, ease, delay },
});

const Hero = ({ ready }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // A soft ember spotlight that follows the pointer.
  const mx = useMotionValue(70);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(700px circle at ${sx}% ${sy}%, rgba(255,91,55,0.16), transparent 60%)`;

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-void pt-28 sm:pt-32"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[520px] w-[520px] rounded-full bg-lilac/10 blur-[140px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,239,233,1) 1px, transparent 1px), linear-gradient(90deg, rgba(242,239,233,1) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage: "radial-gradient(ellipse at 50% 40%, #000 20%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, #000 20%, transparent 70%)",
        }}
      />

      <motion.div style={{ opacity: fade }} className="shell relative z-10 flex flex-1 flex-col">
        {/* Top meta row */}
        <div className="grid grid-cols-2 gap-6 border-b border-paper/10 pb-6 sm:grid-cols-4">
          {[
            ["Role", "Full-stack developer"],
            ["Focus", "SaaS · AI · Dashboards"],
            ["Based in", "Prishtinë, Kosovo"],
            ["Status", "Open to new work"],
          ].map(([k, v], i) => (
            <motion.div key={k} {...fadeUp(ready, 0.5 + i * 0.08)}>
              <p className="eyebrow text-paper/40">{k}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-paper/90">
                {k === "Status" && <span className="h-2 w-2 animate-blink rounded-full bg-ember" />}
                {v}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Name */}
        <motion.h1
          style={{ y: nameY }}
          className="relative mt-10 flex flex-1 flex-col justify-center font-display font-semibold uppercase leading-[0.8] tracking-tightest text-paper sm:mt-6"
          aria-label="Albina Demaj"
        >
          <span className="block text-[26vw] sm:text-[23vw] lg:text-[min(20.5vw,292px)]">
            <Letters word="Albina" ready={ready} delay={0.15} />
          </span>
          <span className="flex items-center justify-end gap-[min(2vw,28px)] text-[26vw] sm:text-[23vw] lg:text-[min(20.5vw,292px)]">
            {/*
              Cut-out portrait on an ember arch. The photo is wider and taller than
              the arch, so the head rises above it; the clip only trims the sides
              and the rounded bottom. Negative margins keep the line height.
            */}
            <motion.span
              initial={{ opacity: 0, y: 70 }}
              animate={ready ? { opacity: 1, y: 0, transition: { duration: 1.2, ease, delay: 0.55 } } : {}}
              whileHover="hover"
              className="group relative z-10 -my-[2.6vw] mr-[1vw] hidden aspect-[4/5] w-[17vw] shrink-0 sm:block lg:-my-[min(2.6vw,38px)] lg:w-[min(17vw,240px)]"
            >
              {/* Glow */}
              <span className="pointer-events-none absolute inset-x-[8%] bottom-[-6%] top-[30%] rounded-full bg-ember/50 blur-[40px] transition-opacity duration-700 group-hover:opacity-90" />
              {/* Arch */}
              <motion.span
                variants={{ hover: { scale: 1.03 } }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="absolute inset-x-0 bottom-0 h-[80%] overflow-hidden rounded-b-[min(1.8vw,26px)] rounded-t-[999px] bg-gradient-to-b from-flare via-ember to-[#C7381B]"
              >
                <span
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-radial-gradient(circle at 50% 110%, rgba(255,255,255,0.35) 0 1px, transparent 1px 14px)",
                  }}
                />
              </motion.span>
              {/* Person */}
              <motion.span
                className="absolute inset-0"
                style={{ clipPath: "inset(-40% 0 0 0 round 0 0 min(1.8vw, 26px) min(1.8vw, 26px))" }}
                variants={{ hover: { y: "-3%" } }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              >
                <motion.img
                  src="/albina-cutout.webp"
                  alt=""
                  style={{ scale: portraitScale, transformOrigin: "50% 100%" }}
                  className="absolute bottom-0 left-[-7%] w-[114%] max-w-none drop-shadow-[0_10px_25px_rgba(9,9,10,0.45)]"
                />
              </motion.span>
              {/* Label */}
              <span className="absolute -bottom-[0.9vw] left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-paper/15 bg-void/85 px-3 py-1.5 font-mono text-[10px] font-normal normal-case tracking-[0.1em] text-paper backdrop-blur lg:-bottom-3">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ember" />
                Hi, I’m Albina
              </span>
            </motion.span>
            <Letters word="Demaj" ready={ready} delay={0.35} />
          </span>
        </motion.h1>

        {/* Bottom row */}
        <div className="grid items-end gap-8 pb-8 pt-10 sm:grid-cols-[1fr_auto] sm:pb-10">
          <motion.p
            {...fadeUp(ready, 0.9)}
            className="max-w-xl text-lg leading-relaxed text-paper/70 sm:text-xl"
          >
            I design and build{" "}
            <span className="font-serif text-[1.15em] italic text-paper">software people rely on</span>{" "}
            — attendance platforms, AI analytics and dashboards — from the database to the last
            pixel.
          </motion.p>

          <motion.div {...fadeUp(ready, 1.05)} className="flex items-center gap-4">
            <Magnetic strength={0.4}>
              <a
                href="#work"
                data-cursor="Go"
                className="group relative flex h-28 w-28 items-center justify-center rounded-full border border-paper/20 text-paper sm:h-32 sm:w-32"
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
                  <defs>
                    <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text className="fill-paper/60 font-mono text-[8.5px] uppercase tracking-[0.3em]">
                    <textPath href="#circle">Selected work · 2023 — 2026 ·</textPath>
                  </text>
                </svg>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember text-xl text-void transition-transform duration-500 group-hover:scale-110">
                  ↓
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
