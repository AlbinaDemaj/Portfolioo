import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/* Fades and lifts its children once they scroll into view. */
export const Reveal = ({ children, delay = 0, y = 32, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  );
};

/* Each word rises out of its own mask, staggered. */
export const SplitWords = ({ text, className = "", wordClassName = "", delay = 0, stagger = 0.06 }) => (
  <motion.span
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-10% 0px" }}
    aria-label={text}
  >
    {text.split(" ").map((word, i) => (
      <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <motion.span
          className={`inline-block ${wordClassName}`}
          variants={{
            hidden: { y: "110%", rotate: 4 },
            show: { y: "0%", rotate: 0, transition: { duration: 1, ease, delay: delay + i * stagger } },
          }}
        >
          {word}
          {" "}
        </motion.span>
      </span>
    ))}
  </motion.span>
);

/* "(02) — Selected work" style label used at the top of each section. */
export const SectionLabel = ({ index, children, className = "" }) => (
  <Reveal className={`flex items-center gap-4 ${className}`} y={12}>
    <span className="eyebrow text-ember">({index})</span>
    <span className="h-px w-10 bg-paper/20" />
    <span className="eyebrow text-paper/60">{children}</span>
  </Reveal>
);
