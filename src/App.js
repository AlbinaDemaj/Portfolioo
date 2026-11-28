import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

import Preloader from "./components/Preloader";
import Cursor from "./components/fx/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";
import Archive from "./components/Archive";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-ember"
      style={{ scaleX }}
    />
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  /* Hold the page still while the intro curtain is up. */
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    if (loading) window.scrollTo(0, 0);
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>

      <div className="grain" aria-hidden />
      <Cursor />
      <ScrollProgress />
      <Navbar ready={!loading} />

      <main className="overflow-x-clip">
        <Hero ready={!loading} />
        <Marquee />
        <Work />
        <Archive />
        <About />
        <Skills />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
