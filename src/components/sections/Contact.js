import { FiMail, FiGithub, FiLinkedin, FiArrowUpRight } from "react-icons/fi";

const Contact = () => {
  return (
    <section id="contact" className="bg-white px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-[#52B788]">
            Contact
          </p>

          <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-[#081C15] md:text-6xl">
            Let’s talk about your next idea.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#52796F]">
            I’m open to internships, freelance projects and full-stack
            development opportunities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <a
            href="mailto:demajalbina3@gmail.com"
            className="group rounded-[32px] border border-[#DDEFE5] bg-[#F6FBF8] p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-[#D8F3DC]"
          >
            <FiMail className="text-3xl text-[#1B4332]" />

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-[#52B788]">
              Email
            </p>

            <h3 className="mt-3 break-all text-xl font-black text-[#081C15]">
              demajalbina3@gmail.com
            </h3>

            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
              Send Email
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </a>

          <a
            href="https://github.com/albinademaj"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[32px] border border-[#DDEFE5] bg-[#F6FBF8] p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-[#D8F3DC]"
          >
            <FiGithub className="text-3xl text-[#1B4332]" />

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-[#52B788]">
              GitHub
            </p>

            <h3 className="mt-3 text-2xl font-black text-[#081C15]">
              View my code
            </h3>

            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
              Open GitHub
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/albina-demaj-881293300/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[32px] border border-[#DDEFE5] bg-[#F6FBF8] p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-[#D8F3DC]"
          >
            <FiLinkedin className="text-3xl text-[#1B4332]" />

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-[#52B788]">
              LinkedIn
            </p>

            <h3 className="mt-3 text-2xl font-black text-[#081C15]">
              Connect with me
            </h3>

            <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#1B4332]">
              Open LinkedIn
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;