import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import useLocalTime from "../hooks/useLocalTime";

const Footer = () => {
  const time = useLocalTime();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-paper/10 bg-void">
      <div className="shell grid gap-8 py-10 text-sm text-paper/50 sm:grid-cols-3">
        <p>© {new Date().getFullYear()} Albina Demaj. Designed & built by hand.</p>
        <p className="sm:text-center">
          Prishtinë — <span className="font-mono text-paper">{time}</span> CET
        </p>
        <a
          href="#home"
          className="group flex items-center gap-2 text-paper sm:justify-self-end"
          data-cursor="Up"
        >
          Back to top
          <span className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
        </a>
      </div>
      <motion.p
        style={{ y }}
        aria-hidden
        className="select-none whitespace-nowrap text-center font-display text-[15.6vw] font-semibold uppercase leading-[0.78] tracking-tightest text-paper/[0.06]"
      >
        Albina Demaj
      </motion.p>
    </footer>
  );
};

export default Footer;
