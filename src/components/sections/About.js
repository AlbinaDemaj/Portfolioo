const About = () => {
  const highlights = [
    {
      label: "Experience",
      value: "Skymirror Inc.",
      text: "Completed a 6-month Software Development Internship / Professional Practice focused on full-stack development and modern web applications.",
    },
    {
      label: "Role",
      value: "Full-Stack Developer",
      text: "Building frontend interfaces and backend systems with a product-focused mindset.",
    },
    {
      label: "Education",
      value: "Master’s Degree",
      text: "Computer Science background with strong academic and practical development experience.",
    },
    {
      label: "Focus",
      value: "Premium UI & Clean Code",
      text: "Creating polished, maintainable and scalable web applications.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-6 py-32"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#D8F3DC]/80 blur-[120px]" />

      <div className="absolute -right-40 bottom-10 h-[420px] w-[420px] rounded-full bg-[#B7E4C7]/50 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
        
        {/* LEFT SIDE */}
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[#52B788]">
            About Me
          </p>

          <h2 className="text-4xl font-black leading-[1.08] tracking-[-0.04em] text-[#081C15] md:text-6xl">
            I build digital products with clarity, purpose and attention to
            detail.
          </h2>

          <div className="mt-7 h-[4px] w-24 rounded-full bg-[#52B788]" />

          <p className="mt-8 text-lg leading-8 text-[#52796F]">
            I’m a Computer Science Master’s student and Full-Stack Developer
            focused on creating modern web applications that combine clean
            interfaces with reliable backend architecture.
          </p>

          <p className="mt-5 text-lg leading-8 text-[#52796F]">
            My work is centered around React, Laravel, Tailwind and MySQL,
            with a strong focus on premium user experience, responsive design,
            maintainable code and real-world product value.
          </p>

          <p className="mt-5 text-lg leading-8 text-[#52796F]">
            During my professional practice at Skymirror Inc., I worked on
            real-world software development projects, gaining practical
            experience in frontend systems, backend architecture and modern
            product-focused workflows.
          </p>

          {/* TECH TAGS */}
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              "React",
              "Laravel",
              "Tailwind",
              "MySQL",
              "UI/UX",
              "Dashboards",
              "Full-Stack",
            ].map((item) => (
              <span
                key={item}
                className="
                  rounded-full
                  border border-[#DDEFE5]
                  bg-[#F6FBF8]
                  px-4 py-2
                  text-sm font-bold
                  text-[#1B4332]
                "
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="grid gap-5 sm:grid-cols-2">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="
                group rounded-[32px]
                border border-[#DDEFE5]
                bg-[#FDFEFE]/90
                p-7
                shadow-[0_15px_45px_rgba(27,67,50,0.05)]
                backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-2
                hover:border-[#B7E4C7]
                hover:shadow-[0_25px_70px_rgba(27,67,50,0.10)]
              "
            >
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#52B788]">
                {item.label}
              </p>

              <h3 className="mt-4 text-[1.7rem] leading-tight font-black tracking-tight text-[#081C15]">
                {item.value}
              </h3>

              <p className="mt-4 text-[15px] leading-7 text-[#52796F]">
                {item.text}
              </p>

              <div
                className="
                  mt-7 h-[3px] w-12 rounded-full
                  bg-[#52B788]
                  transition-all duration-300
                  group-hover:w-full
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;