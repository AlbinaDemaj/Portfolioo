import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPhp,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiBootstrap,
  SiLaravel,
  SiMysql,
  SiVite,
  SiGit,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { icon: <FaReact />, name: "React", type: "Frontend" },
    { icon: <FaJs />, name: "JavaScript", type: "Logic" },
    { icon: <SiLaravel />, name: "Laravel", type: "Backend" },
    { icon: <SiTailwindcss />, name: "Tailwind", type: "UI Design" },
    { icon: <SiMysql />, name: "MySQL", type: "Database" },
    { icon: <FaPhp />, name: "PHP", type: "Backend" },
    { icon: <FaHtml5 />, name: "HTML5", type: "Structure" },
    { icon: <FaCss3Alt />, name: "CSS3", type: "Styling" },
    { icon: <SiBootstrap />, name: "Bootstrap", type: "UI Kit" },
    { icon: <SiVite />, name: "Vite", type: "Tooling" },
    { icon: <SiGit />, name: "Git", type: "Version Control" },
  ];

  const repeatedSkills = [...skills, ...skills];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#F6FBF8] px-6 py-32"
    >
      <div className="absolute left-[-180px] top-20 h-[450px] w-[450px] rounded-full bg-[#D8F3DC]/80 blur-[130px]" />
      <div className="absolute right-[-180px] bottom-10 h-[450px] w-[450px] rounded-full bg-[#B7E4C7]/60 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-[#52B788]">
            Skills & Technologies
          </p>

          <h2 className="text-4xl font-black tracking-[-0.05em] text-[#081C15] md:text-6xl">
            My modern full-stack toolkit.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#52796F]">
            Technologies I use to build clean interfaces, scalable systems and
            premium digital experiences.
          </p>
        </div>

        {/* SLIDER */}
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#F6FBF8] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#F6FBF8] to-transparent" />

          <div className="flex w-max animate-skills-slide gap-6">
            {repeatedSkills.map((skill, index) => (
              <div
                key={index}
                className="
                  group flex min-w-[260px] items-center gap-5
                  rounded-[30px]
                  border border-[#DDEFE5]
                  bg-white/90
                  p-6
                  shadow-[0_18px_55px_rgba(27,67,50,0.07)]
                  backdrop-blur-xl
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#B7E4C7]
                  hover:bg-white
                  hover:shadow-[0_28px_80px_rgba(27,67,50,0.13)]
                "
              >
                <div
                  className="
                    flex h-16 w-16 shrink-0 items-center justify-center
                    rounded-2xl
                    bg-gradient-to-br from-[#D8F3DC] to-[#B7E4C7]
                    text-3xl text-[#1B4332]
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:rotate-6
                  "
                >
                  {skill.icon}
                </div>

                <div>
                  <h3 className="text-2xl font-black tracking-[-0.04em] text-[#081C15]">
                    {skill.name}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#52796F]">
                    {skill.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECOND ROW REVERSE */}
        <div className="relative mt-7 overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#F6FBF8] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#F6FBF8] to-transparent" />

          <div className="flex w-max animate-skills-slide-reverse gap-6">
            {repeatedSkills.reverse().map((skill, index) => (
              <div
                key={index}
                className="
                  group flex min-w-[240px] items-center gap-5
                  rounded-[30px]
                  border border-[#DDEFE5]
                  bg-white/75
                  p-6
                  shadow-[0_18px_55px_rgba(27,67,50,0.05)]
                  backdrop-blur-xl
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#B7E4C7]
                  hover:bg-white
                  hover:shadow-[0_28px_80px_rgba(27,67,50,0.13)]
                "
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#D8F3DC] text-2xl text-[#1B4332] transition-all duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>

                <div>
                  <h3 className="text-xl font-black tracking-[-0.04em] text-[#081C15]">
                    {skill.name}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#52796F]">
                    {skill.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOCUS CARD */}
        <div className="relative mt-24 overflow-hidden rounded-[42px] border border-[#DDEFE5] bg-white/85 p-12 text-center shadow-[0_25px_90px_rgba(27,67,50,0.08)] backdrop-blur-2xl">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#D8F3DC]/70 blur-[100px]" />

          <div className="relative z-10">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#52B788]">
              Current Focus
            </p>

            <h3 className="mt-5 text-4xl font-black tracking-[-0.05em] text-[#081C15]">
              Full-Stack SaaS Platforms & Premium Product Experiences
            </h3>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#52796F]">
              Currently focused on modern React & Laravel applications,
              scalable dashboard systems, AI-powered platforms and polished
              digital experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;