import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { Reveal, SectionLabel } from "./fx/Reveal";

const statement =
  "I care as much about how a product feels as how it is wired underneath. I take ideas from a blank database to a polished interface — and I stay for the details that make software feel finished.";

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
};

const Counter = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

const stats = [
  { to: 16, suffix: "+", label: "Projects shipped" },
  { to: 2, suffix: "", label: "SaaS products built end to end" },
  { to: 3, suffix: "", label: "Languages my apps speak — SQ · EN · DE" },
  { to: 6, suffix: "mo", label: "Professional practice at Skymirror" },
];

const facts = [
  ["Currently", "MSc Computer Science"],
  ["Experience", "Skymirror Inc."],
  ["Based in", "Kosovo · Remote friendly"],
  ["Loves", "Clean data models & micro-interactions"],
];

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <section id="about" className="relative bg-void py-28 sm:py-40">
      <div className="shell">
        <SectionLabel index="02">About</SectionLabel>

        <p
          ref={ref}
          className="mt-12 max-w-[22ch] font-display text-[clamp(2rem,5.4vw,5.2rem)] font-medium leading-[1.02] tracking-tight text-paper sm:max-w-none"
        >
          {words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {word}
            </Word>
          ))}
        </p>

        <div className="mt-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <figure className="group relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ash" data-cursor="Hello">
              <img
                src="/albina.jpg"
                alt="Portrait of Albina Demaj"
                loading="lazy"
                className="h-full w-full scale-105 object-cover object-[50%_25%] grayscale transition duration-[1.2s] ease-out group-hover:scale-100 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                <span className="font-serif text-3xl italic text-paper">Albina Demaj</span>
                <span className="eyebrow text-paper/60">Prishtinë · 42.66°N</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col justify-between gap-14">
            <div className="space-y-6 text-lg leading-relaxed text-paper/65">
              <Reveal>
                <p>
                  My work lives around <span className="text-paper">React, Laravel and Node</span>. Lately
                  that means full products: <span className="text-paper">Prezenca</span>, a multi-tenant
                  attendance platform with GPS geofences and a network agent, and{" "}
                  <span className="text-paper">MediaPulse</span>, an AI analytics tool that tells creators
                  what actually changed.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p>
                  Six months at <span className="text-paper">Skymirror Inc.</span> taught me how real teams
                  review, test and ship. Now I bring that to every project: honest naming, tests where they
                  matter, and interfaces that stay calm under real content.
                </p>
              </Reveal>
            </div>

            <dl className="divide-y divide-paper/10 border-y border-paper/10">
              {facts.map(([k, v], i) => (
                <Reveal key={k} delay={i * 0.05} y={12}>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                    <dt className="eyebrow text-paper/40">{k}</dt>
                    <dd className="text-paper">{v}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-paper/10 bg-paper/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-void p-6 sm:p-10">
              <p className="font-display text-6xl font-semibold tracking-tightest text-paper sm:text-8xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-4 max-w-[16ch] text-sm leading-relaxed text-paper/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
