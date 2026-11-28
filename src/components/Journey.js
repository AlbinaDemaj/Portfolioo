import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { journey } from "../data/journey";
import { Reveal, SectionLabel, SplitWords } from "./fx/Reveal";

const Journey = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="relative bg-coal py-28 sm:py-40">
      <div className="shell grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel index="04">Journey</SectionLabel>
          <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tightest text-paper sm:text-7xl">
            <SplitWords text="A steady line," />
            <br />
            <span className="font-serif font-normal italic text-ember">
              <SplitWords text="always forward." delay={0.15} />
            </span>
          </h2>
          <Reveal>
            <p className="mt-8 max-w-sm text-paper/55">
              From computer science fundamentals to shipping real products, with the certificates
              picked up along the way.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative pl-10 sm:pl-14">
          <span className="absolute bottom-0 left-[7px] top-0 w-px bg-paper/10 sm:left-[11px]" />
          <motion.span
            className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-ember to-flare sm:left-[11px]"
            style={{ height: line }}
          />
          {journey.map((item, i) => (
            <Reveal as="li" key={item.title} delay={0.04 * i} className="relative pb-14 last:pb-0">
              <span className="absolute -left-10 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-paper/25 bg-coal sm:-left-14 sm:h-[23px] sm:w-[23px]">
                <span className="h-[5px] w-[5px] rounded-full bg-ember sm:h-[7px] sm:w-[7px]" />
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-ember">{item.period}</span>
                <span className="chip">{item.kind}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-paper sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-paper/55">{item.org}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-paper/55">{item.note}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Journey;
