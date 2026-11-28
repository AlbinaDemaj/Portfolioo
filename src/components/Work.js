import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import { featured } from "../data/projects";
import { SectionLabel } from "./fx/Reveal";

/* Screenshot in a browser frame that tilts toward the pointer. */
const TiltFrame = ({ project }) => {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 18 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  const Wrapper = project.link ? "a" : "div";
  const wrapperProps = project.link
    ? { href: project.link, target: "_blank", rel: "noreferrer", "data-cursor": "Visit" }
    : { "data-cursor": "View" };

  return (
    <div className="[perspective:1400px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={{ rotateX: srx, rotateY: sry }} className="relative">
        <div
          className="absolute -inset-8 rounded-[40px] opacity-50 blur-3xl"
          style={{ background: `radial-gradient(circle at 50% 50%, ${project.tint}55, transparent 70%)` }}
        />
        <Wrapper
          {...wrapperProps}
          className="group relative block overflow-hidden rounded-[22px] border border-paper/10 bg-ash shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center gap-2 border-b border-paper/10 bg-coal px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="ml-3 truncate rounded-full bg-paper/[0.05] px-3 py-1 font-mono text-[10px] text-paper/40">
              {project.slug}.app
            </span>
          </div>
          <div className="aspect-[10/7] overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} — ${project.category}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-[1.2s] ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Wrapper>
      </motion.div>
    </div>
  );
};

const Panel = ({ project, index, total }) => (
  <article className="relative grid w-full shrink-0 items-center gap-10 border-t border-paper/10 py-16 lg:w-[86vw] lg:max-w-[1500px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:border-l lg:border-t-0 lg:py-0 lg:pl-14">
    <div className="order-2 lg:order-1">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-ember">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="h-px w-8 bg-paper/20" />
        <span className="eyebrow text-paper/50">{project.year}</span>
        {index < 2 && <span className="chip border-ember/40 text-ember">New</span>}
      </div>

      <h3 className="mt-6 font-display text-[clamp(3rem,6.5vw,7rem)] font-semibold leading-[0.9] tracking-tightest text-paper">
        {project.title}
      </h3>
      <p className="mt-3 font-serif text-2xl italic text-paper/60">{project.category}</p>

      <p className="mt-6 max-w-lg leading-relaxed text-paper/65">{project.description}</p>

      <ul className="mt-6 space-y-2">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-center gap-3 text-sm text-paper/80">
            <span className="h-1 w-1 rounded-full" style={{ background: project.tint }} />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>

      <p className="mt-7 eyebrow text-paper/35">Role — {project.role}</p>
    </div>

    <div className="order-1 lg:order-2">
      <TiltFrame project={project} />
    </div>
  </article>
);

const useIsDesktop = () => {
  const query = "(min-width: 1024px)";
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return match;
};

/*
 * On desktop the section pins to the viewport and vertical scroll drives the
 * reel sideways; its height is set so the scroll distance equals the overflow.
 * On smaller screens it is a plain vertical stack.
 */
const Work = () => {
  const section = useRef(null);
  const track = useRef(null);
  const desktop = useIsDesktop();
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!desktop) return undefined;
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(featured.length - 1, Math.max(0, Math.round(v * featured.length - 0.35))));
  });

  return (
    <section
      id="work"
      ref={section}
      className="relative overflow-x-clip bg-coal"
      style={desktop ? { height: `calc(${distance}px + 100vh)` } : undefined}
    >
      <div className={desktop ? "sticky top-0 flex h-screen flex-col overflow-hidden" : ""}>
        <div className="shell flex items-end justify-between gap-6 pt-24 lg:pt-28">
          <div>
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-semibold tracking-tightest text-paper sm:text-7xl">
              Things I’ve <span className="font-serif font-normal italic text-ember">built</span>
            </h2>
          </div>
          <div className="hidden text-right lg:block">
            <p className="font-display text-5xl font-semibold tabular-nums tracking-tight text-paper">
              {String(active + 1).padStart(2, "0")}
              <span className="text-paper/25">/{String(featured.length).padStart(2, "0")}</span>
            </p>
            <p className="mt-1 eyebrow text-paper/45">{featured[active].title}</p>
          </div>
        </div>

        <div className="relative flex-1 lg:flex lg:items-center">
          <motion.div
            ref={track}
            style={desktop ? { x } : undefined}
            className="shell flex flex-col lg:mx-0 lg:w-max lg:max-w-none lg:flex-row lg:items-center lg:gap-14 lg:pl-12 lg:pr-[8vw]"
          >
            {featured.map((project, i) => (
              <Panel key={project.slug} project={project} index={i} total={featured.length} />
            ))}
          </motion.div>
        </div>

        {desktop && (
          <div className="shell pb-8">
            <div className="h-px w-full bg-paper/10">
              <motion.div className="h-px bg-ember" style={{ width: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Work;
