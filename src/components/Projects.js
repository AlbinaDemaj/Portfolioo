import { useEffect, useState } from "react";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiLock,
} from "react-icons/fi";

const Projects = () => {
  const projects = [
  {
    title: "EventetSot",
    category: "Featured Project",
    tech: ["React", "Tailwind", "Laravel", "MySQL"],
    description:
      "Modern event platform redesigned with React and Tailwind while keeping Laravel backend logic and user panel experience.",
    image: "/projects/eventetsot.png",
    link: null,
  },

  {
    title: "Beauty System",
    category: "Dashboard System",
    tech: ["Laravel", "React", "Tailwind", "MySQL"],
    description:
      "Luxury management dashboard with appointments, clients module and premium UI.",
    image: "/projects/beauty-system.png",
    link: null,
  },

  {
    title: "Traquiva",
    category: "Platform Experience",
    tech: ["Community", "Admin", "Product"],
    description:
      "Platform work related to beta testing, dashboard feedback and community experience.",
    image: "/projects/traquiva.png",
    link: "https://traquiva.com/",
  },

  {
    title: "GrowCast",
    category: "AI Agriculture App",
    tech: ["React", "Laravel", "AI"],
    description:
      "Agriculture application using AI and weather data for smarter farming decisions.",
    image: "/projects/growcast.png",
    link: null,
  },

  {
    title: "Glowly",
    category: "E-commerce UI",
    tech: ["React", "Tailwind"],
    description:
      "Modern skincare products website with elegant shopping experience.",
    image: "/projects/glowly.png",
    link: "https://glowinga.netlify.app/",
  },

  {
    title: "Coffee Shop",
    category: "Coffee Website",
    tech: ["React", "Tailwind"],
    description:
      "Coffee ordering website focused on modern UI and responsive design.",
    image: "/projects/coffeshop.png",
    link: "https://startling-entremet-906389.netlify.app/",
  },

  {
    title: "Pet Shop",
    category: "Pet Website",
    tech: ["HTML", "CSS"],
    description:
      "Pet adoption and shop website designed for user-friendly browsing.",
    image: "/projects/petshop.png",
    link: null,
  },

  {
    title: "Restaurant",
    category: "Restaurant Website",
    tech: ["HTML", "Tailwind CSS"],
    description:
      "Restaurant website with modern responsive sections and clean UI.",
    image: "/projects/restaur.png",
    link: "https://albinademaj.github.io/RESTAUR/",
  },

  {
    title: "RioRelax",
    category: "Hotel Website",
    tech: ["HTML", "CSS"],
    description:
      "Hotel website showcasing rooms, services and hospitality design.",
    image: "/projects/Riorelax.png",
    link: "https://albinademaj.github.io/RioRelax/",
  },

  {
    title: "TastyBite",
    category: "Recipe Website",
    tech: ["Bootstrap", "JavaScript"],
    description:
      "Cooking recipes website with categorized meals and simple browsing.",
    image: "/projects/tastybite.png",
    link: "https://albinademaj.github.io/TastyBite/",
  },

  {
    title: "Mixtas",
    category: "E-commerce Website",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "E-commerce website with product listings and responsive layout.",
    image: "/projects/mixtas.png",
    link: "https://albinademaj.github.io/Mixtas/",
  },

  {
    title: "Garage",
    category: "Garage Website",
    tech: ["HTML", "CSS"],
    description:
      "Automotive and garage service website with modern layout.",
    image: "/projects/garage.png",
    link: null,
  },

  {
    title: "Petalio",
    category: "Flower Website",
    tech: ["HTML", "CSS"],
    description:
      "Elegant flower shop website with premium aesthetic sections.",
    image: "/projects/petalio.png",
    link: null,
  },

  {
    title: "FFlower Atelier",
    category: "Brand Website",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "Elegant website for a flower atelier and bouquet showcase.",
    image: "/projects/FFlover.png",
    link: "https://albinademaj.github.io/fflower-atlier/",
  },
];

  const [active, setActive] = useState(0);
  const currentProject = projects[active];

  const nextProject = () => {
    setActive((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActive((prev) => (prev - 1 + projects.length) % projects.length);
  };

  useEffect(() => {
    const timer = setInterval(nextProject, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#FBFDFB] px-6 py-28"
    >
      <div className="absolute left-[-120px] top-0 h-[360px] w-[360px] rounded-full bg-[#D8F3DC]/60 blur-[110px]" />
      <div className="absolute right-[-140px] top-48 h-[420px] w-[420px] rounded-full bg-[#B7E4C7]/50 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#DDEFE5] bg-white px-5 py-2 shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2D6A4F]" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#1B4332]">
              Selected Work
            </span>
          </div>

          <h2 className="text-5xl font-black leading-tight tracking-[-0.055em] text-[#050505] md:text-7xl">
            Projects that make an{" "}
            <span className="italic text-[#2D6A4F]">impact.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500">
            A collection of full-stack applications and modern websites built
            with clean code and attention to detail.
          </p>
        </div>

        <div className="relative">
          <button
            onClick={prevProject}
            className="absolute left-[-32px] top-1/2 z-20 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#081C15] shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition hover:-translate-y-[55%] hover:scale-105 lg:flex"
          >
            <FiChevronLeft size={26} />
          </button>

          <button
            onClick={nextProject}
            className="absolute right-[-32px] top-1/2 z-20 hidden h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#081C15] shadow-[0_18px_50px_rgba(15,23,42,0.12)] transition hover:-translate-y-[55%] hover:scale-105 lg:flex"
          >
            <FiChevronRight size={26} />
          </button>

          <div className="grid overflow-hidden rounded-[34px] border border-[#E7EFE9] bg-white shadow-[0_35px_100px_rgba(27,67,50,0.10)] lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col justify-center px-8 py-12 md:px-16">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#52B788]" />
                <span className="text-xs font-black uppercase tracking-[0.25em] text-[#2D6A4F]">
                  Featured Project
                </span>
              </div>

              <h3 className="text-5xl font-black tracking-[-0.055em] text-[#050505] md:text-6xl">
                {currentProject.title}
              </h3>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-500">
                {currentProject.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {currentProject.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#DDEFE5] bg-[#F6FBF8] px-4 py-2 text-xs font-semibold text-[#1B4332]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                {currentProject.link ? (
                  <a
                    href={currentProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-2xl bg-[#1B4332] px-7 py-4 text-sm font-bold text-white shadow-[0_18px_35px_rgba(27,67,50,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#2D6A4F]"
                  >
                    View Project
                    <FiArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-7 py-4 text-sm font-bold text-[#374151] shadow-sm">
                    <FiLock />
                    Private Project
                  </span>
                )}
              </div>

              <div className="mt-12 flex items-center gap-5">
                <span className="text-xl font-black text-[#2D6A4F]">
                  {String(active + 1).padStart(2, "0")}
                </span>

                <span className="text-lg text-slate-400">
                  / {String(projects.length).padStart(2, "0")}
                </span>

                <div className="h-[3px] w-44 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#2D6A4F] transition-all duration-500"
                    style={{
                      width: `${((active + 1) / projects.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="relative min-h-[420px] overflow-hidden bg-[#F1F5F2] lg:min-h-[520px]">
              <img
                key={currentProject.image}
                src={currentProject.image}
                alt={currentProject.title}
                className="h-full w-full object-cover transition-all duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(216,243,220,0.45),transparent_35%)]" />
            </div>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="flex gap-5 overflow-x-auto pb-4">
            {projects.map((project, index) => (
              <button
                key={project.title}
                onClick={() => setActive(index)}
                className={`relative min-w-[180px] rounded-[22px] border bg-white p-3 text-center transition-all duration-300 ${
                  active === index
                    ? "border-[#52B788] shadow-[0_20px_50px_rgba(27,67,50,0.12)]"
                    : "border-[#E7EFE9] shadow-sm hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-24 w-full rounded-[16px] object-cover"
                />

                <h4
                  className={`mt-4 text-sm font-black ${
                    active === index ? "text-[#2D6A4F]" : "text-[#081C15]"
                  }`}
                >
                  {project.title}
                </h4>

                <p className="mt-1 text-xs text-slate-500">
                  {project.category}
                </p>

                {active === index && (
                  <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#52B788]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;