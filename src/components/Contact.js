import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./fx/Magnetic";
import { SectionLabel, SplitWords, Reveal } from "./fx/Reveal";

const EMAIL = "demajalbina3@gmail.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/albina-demaj-881293300/" },
  { label: "GitHub", href: "https://github.com/albinademaj" },
  { label: "Email", href: `mailto:${EMAIL}` },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-void pb-16 pt-28 sm:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/[0.12] blur-[180px]" />

      <div className="shell relative">
        <SectionLabel index="05">Contact</SectionLabel>

        <h2 className="mt-10 font-display text-[clamp(3.2rem,11vw,11rem)] font-semibold leading-[0.88] tracking-tightest text-paper">
          <SplitWords text="Let’s build" />
          <br />
          <span className="font-serif font-normal italic text-ember">
            <SplitWords text="something rare." delay={0.2} />
          </span>
        </h2>

        <div className="mt-16 grid items-center gap-12 border-t border-paper/10 pt-12 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="max-w-md text-lg leading-relaxed text-paper/60">
              A SaaS idea, a dashboard that needs taming or a team that needs another pair of hands.
              I read every message and reply within a day.
            </p>
            <button
              type="button"
              onClick={copy}
              data-cursor="Copy"
              className="group mt-8 flex items-center gap-4 text-left"
            >
              <span className="font-display text-2xl font-medium text-paper underline decoration-paper/20 underline-offset-8 transition-colors group-hover:decoration-ember sm:text-4xl">
                {EMAIL}
              </span>
              <span className="relative h-6 w-20 overflow-hidden font-mono text-xs uppercase tracking-wider">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "done" : "copy"}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className={`absolute inset-0 flex items-center ${copied ? "text-ember" : "text-paper/40"}`}
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </Reveal>

          <Reveal delay={0.1} className="flex justify-start lg:justify-end">
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${EMAIL}`}
                data-cursor="Write"
                className="group relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-ember text-void sm:h-56 sm:w-56"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                <span className="relative text-center font-display text-xl font-semibold leading-tight sm:text-2xl">
                  Get in
                  <br />
                  touch ↗
                </span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-wrap gap-3">
          {socials.map((s) => (
            <Magnetic key={s.label} strength={0.25}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-3 rounded-full border border-paper/15 px-6 py-3 text-paper/80 transition-colors hover:border-paper hover:bg-paper hover:text-void"
              >
                {s.label}
                <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
              </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
