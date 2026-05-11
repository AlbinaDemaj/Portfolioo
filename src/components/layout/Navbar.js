import { FiArrowUpRight, FiMenu } from "react-icons/fi";

export default function Navbar() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-[#DDEFE5]/70 bg-white/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-6">
        
        {/* LEFT */}
        <a href="#" className="group relative">
          <h1 className="text-[1.35rem] font-black tracking-[-0.05em] text-[#081C15]">
            Albina<span className="text-[#52B788]">.</span>
          </h1>

          <div className="absolute -bottom-1 left-0 h-[3px] w-0 rounded-full bg-[#52B788] transition-all duration-300 group-hover:w-full" />
        </a>

        {/* CENTER */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
                relative text-[15px] font-semibold text-[#52796F]
                transition-all duration-300
                hover:text-[#081C15]
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* RIGHT */}
        <div className="hidden md:flex">
          <a
            href="#contact"
            className="
              group inline-flex items-center gap-2
              rounded-2xl
              border border-[#DDEFE5]
              bg-[#F6FBF8]
              px-5 py-3
              text-sm font-bold text-[#1B4332]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#D8F3DC]
              hover:shadow-[0_10px_30px_rgba(27,67,50,0.10)]
            "
          >
            Let’s Talk

            <FiArrowUpRight
              className="
                transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </a>
        </div>

        {/* MOBILE */}
        <button
          className="
            flex h-11 w-11 items-center justify-center
            rounded-2xl
            border border-[#DDEFE5]
            bg-[#F6FBF8]
            text-[#1B4332]
            md:hidden
          "
        >
          <FiMenu className="text-xl" />
        </button>
      </div>
    </nav>
  );
}