import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Magnetic from "./fx/Magnetic";
import useLocalTime from "../hooks/useLocalTime";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

const ease = [0.76, 0, 0.24, 1];

const Navbar = ({ ready }) => {
  const time = useLocalTime();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !open);
    setScrolled(y > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.7, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`shell flex items-center justify-between py-4 transition-colors duration-500 ${
            scrolled ? "sm:py-3" : "sm:py-6"
          }`}
        >
          <a href="#home" className="group flex items-center gap-3" aria-label="Albina Demaj — home">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-paper font-display text-sm font-bold text-void">
              <span className="transition-transform duration-500 group-hover:-translate-y-8">AD</span>
              <span className="absolute translate-y-8 text-ember transition-transform duration-500 group-hover:translate-y-0">
                ✦
              </span>
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-medium text-paper">Albina Demaj</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">
                Full-stack developer
              </span>
            </span>
          </a>

          <nav
            className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-colors duration-500 md:flex ${
              scrolled ? "border-paper/10 bg-coal/70" : "border-transparent bg-transparent"
            }`}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-paper/70 transition-colors hover:text-paper"
              >
                <span className="block transition-transform duration-500 group-hover:-translate-y-[150%]">
                  {link.label}
                </span>
                <span className="absolute inset-x-4 top-2 block translate-y-[150%] text-ember transition-transform duration-500 group-hover:translate-y-0">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-xs text-paper/50 lg:block">
              PRN <span className="text-paper">{time}</span>
            </span>
            <Magnetic className="hidden md:inline-block">
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-void transition-colors hover:bg-ember"
              >
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ember" />
                Let’s talk
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-paper/15 bg-coal/80 backdrop-blur md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`h-px w-5 bg-paper transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-paper transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[45] flex flex-col justify-between bg-coal px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease }}
          >
            <nav className="flex flex-col">
              {links.map((link, i) => (
                <div key={link.href} className="overflow-hidden border-b border-paper/10">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease }}
                    className="flex items-baseline justify-between py-4 font-display text-5xl font-medium tracking-tight text-paper"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-paper/40">0{i + 1}</span>
                  </motion.a>
                </div>
              ))}
            </nav>
            <div className="flex items-center justify-between text-sm text-paper/50">
              <span>Prishtinë · {time}</span>
              <a href="mailto:demajalbina3@gmail.com" className="text-paper">
                Email me ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
