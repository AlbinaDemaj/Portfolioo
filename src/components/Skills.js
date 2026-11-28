import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillGroups } from "../data/skills";
import { Reveal, SectionLabel, SplitWords } from "./fx/Reveal";

/*
 * Accordion-style capability list: the open group expands to show its tools.
 * Hover (or focus) opens a group on desktop; tap opens it on touch.
 */
const Skills = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="skills" className="relative overflow-hidden bg-void py-28 sm:py-40">
      <div className="pointer-events-none absolute right-[-10%] top-20 h-[600px] w-[600px] rounded-full bg-ember/[0.07] blur-[160px]" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <SectionLabel index="03">Capabilities</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tightest text-paper sm:text-7xl">
              <SplitWords text="One person," />
              <br />
              <span className="font-serif font-normal italic text-ember">
                <SplitWords text="the whole stack." delay={0.15} />
              </span>
            </h2>
          </div>
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-paper/60 lg:ml-auto">
              Not a list of logos. These are the parts of a product I can own: from the schema and the
              API to the AI layer and the last hover state.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-paper/10">
          {skillGroups.map((group, i) => {
            const isOpen = open === i;
            return (
              <div
                key={group.title}
                className="border-b border-paper/10"
                onMouseEnter={() => setOpen(i)}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-8 text-left sm:grid-cols-[5rem_1fr_1fr_auto] sm:py-10"
                >
                  <span className={`font-mono text-sm transition-colors ${isOpen ? "text-ember" : "text-paper/35"}`}>
                    {group.index}
                  </span>
                  <span
                    className={`font-display text-4xl font-semibold tracking-tight transition-colors duration-500 sm:text-6xl lg:text-7xl ${
                      isOpen ? "text-paper" : "text-outline"
                    }`}
                  >
                    {group.title}
                  </span>
                  <span className="hidden text-paper/50 sm:block">{group.caption}</span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg transition-all duration-500 ${
                      isOpen ? "rotate-45 border-ember bg-ember text-void" : "border-paper/20 text-paper"
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-paper/50 sm:hidden">{group.caption}</p>
                      <div className="flex flex-wrap gap-3 pb-10 sm:pl-[6.5rem]">
                        {group.items.map((item, j) => (
                          <motion.span
                            key={item}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * j, duration: 0.5 }}
                            className="rounded-full border border-paper/15 bg-paper/[0.03] px-5 py-2.5 text-paper/85 transition-colors hover:border-ember hover:text-ember"
                          >
                            {item}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
