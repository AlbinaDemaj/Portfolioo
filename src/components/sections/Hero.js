import { TypeAnimation } from "react-type-animation";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiLayers,
  FiZap,
  FiHeart,
  FiMonitor,
} from "react-icons/fi";
import { SiReact, SiLaravel, SiTailwindcss, SiMysql } from "react-icons/si";
import CodeBackground from "../CodeBackground";

const Hero = () => {
  const skills = [
    { name: "React", icon: <SiReact /> },
    { name: "Laravel", icon: <SiLaravel /> },
    { name: "Tailwind", icon: <SiTailwindcss /> },
    { name: "MySQL", icon: <SiMysql /> },
  ];

  const cards = [
    { icon: <FiMonitor />, title: "Modern Interfaces", text: "Responsive UI" },
    { icon: <FiLayers />, title: "Full-Stack", text: "Frontend & backend" },
    { icon: <FiZap />, title: "Fast Apps", text: "Optimized systems" },
    { icon: <FiHeart />, title: "Clean Code", text: "Easy to maintain" },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F6FBF8] px-5 pb-20 pt-28 sm:px-6 lg:pb-24 lg:pt-32"
    >
      <div className="absolute inset-0 opacity-[0.07]">
        <CodeBackground />
      </div>

      <div className="absolute left-[-180px] top-[-120px] h-[520px] w-[520px] rounded-full bg-[#D8F3DC] blur-[130px]" />
      <div className="absolute right-[-220px] top-20 h-[600px] w-[600px] rounded-full bg-[#95D5B2]/50 blur-[150px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/80 px-5 py-3 shadow-lg backdrop-blur-xl">
            <span className="h-3 w-3 rounded-full bg-[#2D6A4F]" />
            <span className="text-sm font-bold text-[#1B4332]">
              Available for new opportunities
            </span>
          </div>

          <h1 className="max-w-3xl text-[3rem] font-black leading-[1.04] tracking-[-0.055em] text-[#081C15] sm:text-[4rem] md:text-[5rem]">
            I build web{" "}
            <span className="relative inline-block italic text-[#2D6A4F]">
              experiences
              <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-[#95D5B2]" />
            </span>{" "}
            that make an impact.
          </h1>

          <div className="mt-7 max-w-xl rounded-[22px] border border-[#DDEFE5] bg-white/75 px-5 py-4 shadow-md backdrop-blur-xl">
            <span className="font-mono text-sm font-bold text-[#081C15]">
              I build{" "}
            </span>
            <span className="font-mono text-sm font-bold text-[#2D6A4F]">
              "
              <TypeAnimation
                sequence={[
                  "elegant React interfaces",
                  1600,
                  "premium Laravel systems",
                  1600,
                  "clean admin dashboards",
                  1600,
                  "full-stack web apps",
                  1600,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
              "
            </span>
          </div>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#52796F]">
            I’m Albina Demaj, a Computer Science Master’s student and{" "}
            <span className="font-black text-[#1B4332]">
              Full-Stack Developer
            </span>{" "}
            focused on creating beautiful, functional and scalable web
            experiences.
          </p>

          <div className="mt-7 grid max-w-md grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-3 rounded-2xl border border-[#DDEFE5] bg-white/85 px-4 py-3 text-sm font-bold text-[#081C15] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#D8F3DC]"
              >
                <span className="text-xl text-[#2D6A4F]">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-[22px] bg-[#063F2B] px-8 py-5 text-sm font-black text-white shadow-[0_20px_55px_rgba(27,67,50,0.32)] transition duration-300 hover:-translate-y-1"
            >
              View My Work
              <FiArrowUpRight />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-[22px] border border-[#DDEFE5] bg-white/90 px-8 py-5 text-sm font-black text-[#1B4332] shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#D8F3DC]"
            >
              Contact Me
              <FiMail />
            </a>
          </div>

          <div className="mt-8 flex gap-4">
            {[FiGithub, FiLinkedin, FiMail].map((Icon, index) => (
              <a
                key={index}
                href={index === 2 ? "#contact" : "#"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DDEFE5] bg-white/85 text-xl text-[#081C15] shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#D8F3DC]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute inset-x-0 top-8 mx-auto h-[430px] w-[430px] rounded-full bg-[#95D5B2]/40 blur-[80px]" />

          <div className="relative mx-auto max-w-[430px] rounded-[42px] border border-white/80 bg-white/65 p-3 shadow-[0_35px_100px_rgba(27,67,50,0.2)] backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[34px] bg-[#D8F3DC]">
              <img
                src="/albina.jpg"
                alt="Albina Demaj"
                className="h-[430px] w-full object-cover object-top sm:h-[500px]"
              />
            </div>
          </div>

          <div className="relative mx-auto -mt-12 max-w-[470px] rounded-[32px] border border-white/15 bg-[#081C15]/95 p-6 text-white shadow-[0_30px_80px_rgba(8,28,21,0.35)] backdrop-blur-2xl sm:-mt-16">
            <p className="font-serif text-xl italic text-[#95D5B2]">
              Hi, I’m
            </p>

            <h2 className="mt-1 font-serif text-4xl font-black">
              Albina Demaj
            </h2>

            <div className="mt-3 h-1.5 w-24 rounded-full bg-[#95D5B2]" />

            <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
              Computer Science Master’s Student &{" "}
              <span className="font-bold text-[#95D5B2]">
                Full-Stack Developer
              </span>
            </p>

            <a
              href="#projects"
              className="absolute right-6 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-[#95D5B2]/40 bg-[#52B788]/20 text-xl text-[#D8F3DC] shadow-[0_0_35px_rgba(82,183,136,0.45)] transition hover:scale-110 sm:flex"
            >
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-[26px] border border-white/70 bg-white/75 p-6 text-center shadow-[0_18px_45px_rgba(27,67,50,0.1)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8F3DC] text-2xl text-[#1B4332]">
              {card.icon}
            </div>

            <h3 className="mt-4 text-sm font-black text-[#081C15]">
              {card.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#52796F]">
              {card.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;