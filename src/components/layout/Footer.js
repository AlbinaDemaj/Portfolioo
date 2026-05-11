import { FiGithub, FiLinkedin, FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#F6FBF8] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 border-t border-[#DDEFE5] pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-black tracking-[-0.04em] text-[#081C15]">
              Albina Demaj
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#52796F]">
              Full-Stack Developer focused on React, Laravel, dashboards and
              clean digital products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#2D6A4F]"
            >
              Contact
              <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://github.com/albinademaj"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDEFE5] bg-white text-[#1B4332] transition-all duration-300 hover:bg-[#D8F3DC]"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/albina-demaj-881293300/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDEFE5] bg-white text-[#1B4332] transition-all duration-300 hover:bg-[#D8F3DC]"
            >
              <FiLinkedin />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-[#52796F] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Albina Demaj. All rights reserved.</p>
          <p>Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;