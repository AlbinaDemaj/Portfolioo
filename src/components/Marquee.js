import { marqueeWords } from "../data/skills";

const Row = ({ words, className }) => (
  <div className={`flex w-max ${className}`}>
    {[0, 1].map((copy) => (
      <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
        {words.map((word) => (
          <span key={`${copy}-${word}`} className="flex items-center gap-8 px-8">
            <span>{word}</span>
            <span className="text-[0.5em]">✦</span>
          </span>
        ))}
      </div>
    ))}
  </div>
);

/* Two bands crossing at a slight angle, running in opposite directions. */
const Marquee = () => (
  <section aria-label="What I work with" className="relative h-[220px] overflow-hidden bg-void sm:h-[300px]">
    <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[4deg] border-y border-paper/10 bg-ash py-4 font-display text-3xl font-medium uppercase tracking-tight text-paper/30 sm:py-6 sm:text-5xl">
      <Row words={[...marqueeWords].reverse()} className="animate-marquee-rev" />
    </div>
    <div className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 -rotate-[3deg] bg-ember py-4 font-display text-3xl font-semibold uppercase tracking-tight text-void shadow-[0_30px_80px_-20px_rgba(255,91,55,0.45)] sm:py-6 sm:text-5xl">
      <Row words={marqueeWords} className="animate-marquee" />
    </div>
  </section>
);

export default Marquee;
