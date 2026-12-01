import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { archive, archiveFilters } from "../data/projects";
import { Reveal } from "./fx/Reveal";

/*
 * The rest of the work as an index. On desktop a preview image floats after
 * the pointer while a row is hovered; on touch screens each row shows a thumb.
 */
const Archive = () => {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });

  const items = filter === "All" ? archive : archive.filter((p) => p.tags.includes(filter));

  return (
    <section
      className="relative bg-coal pb-28 pt-10 sm:pb-40"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-paper/10 pb-8">
          <Reveal>
            <h3 className="font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
              The archive <span className="font-mono text-base align-top text-paper/40">({archive.length})</span>
            </h3>
            <p className="mt-2 text-paper/50">Complete web apps with booking, checkout and admin dashboards, plus a few early sites.</p>
          </Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter archive">
            {archiveFilters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  filter === f ? "text-void" : "text-paper/60 hover:text-paper"
                }`}
              >
                {filter === f && (
                  <motion.span layoutId="archive-pill" className="absolute inset-0 rounded-full bg-paper" />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <ul onMouseLeave={() => setHovered(null)}>
          <AnimatePresence initial={false}>
            {items.map((p, i) => {
              const Row = p.link ? "a" : "div";
              const rowProps = p.link
                ? { href: p.link, target: "_blank", rel: "noreferrer", "data-cursor": "Visit" }
                : {};
              return (
                <motion.li
                  key={p.title}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHovered(p)}
                  className="border-b border-paper/10"
                >
                  <Row
                    {...rowProps}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_1.4fr_1fr_1fr_4rem] sm:gap-6 sm:py-8"
                  >
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-14 w-20 rounded-lg object-cover sm:hidden"
                    />
                    <span className="hidden font-mono text-xs text-paper/35 sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl font-medium tracking-tight text-paper transition-all duration-500 group-hover:translate-x-3 group-hover:text-ember sm:text-4xl lg:text-5xl">
                      {p.title}
                    </span>
                    <span className="hidden text-paper/55 sm:block">{p.category}</span>
                    <span className="hidden font-mono text-xs uppercase tracking-wider text-paper/40 sm:block">
                      {p.tech.join(" · ")}
                    </span>
                    <span className="flex items-center justify-end gap-3 font-mono text-xs text-paper/40">
                      <span className="hidden lg:inline">{p.year}</span>
                      {p.link && (
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15 text-paper transition-all duration-500 group-hover:rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-void">
                          ↗
                        </span>
                      )}
                    </span>
                  </Row>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      {/* Floating preview, desktop only */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <AnimatePresence mode="popLayout">
          {hovered && (
            <motion.div
              key={hovered.title}
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-[260px] w-[360px] overflow-hidden rounded-2xl border border-paper/10 shadow-2xl"
            >
              <img src={hovered.image} alt="" className="h-full w-full object-cover object-top" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Archive;
