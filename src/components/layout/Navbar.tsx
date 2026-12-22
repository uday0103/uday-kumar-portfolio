import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { logo, menu, close } from "../../assets";
import { config } from "../../constants/config";

const Navbar = () => {
  const [active, setActive] = useState<string | null>();
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll);

    const navbarHighlighter = () => {
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((current) => {
        const sectionId = current.getAttribute("id");
        // @ts-ignore
        const sectionHeight = current.offsetHeight;
        const sectionTop =
          current.getBoundingClientRect().top - sectionHeight * 0.2;

        if (sectionTop < 0 && sectionTop + sectionHeight > 0) {
          setActive(sectionId);
        }
      });
    };

    window.addEventListener("scroll", navbarHighlighter);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", navbarHighlighter);
    };
  }, []);

  return (
    <nav
      className={`${styles.paddingX} fixed top-0 z-20 flex w-full items-center border-b py-4 backdrop-blur-xl transition-all duration-300 sm:py-5 ${
        scrolled
          ? "border-[#915eff]/30 bg-[#0b071b]/95 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "border-white/10 bg-[#17102b]/85 shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="h-9 w-9 shrink-0 object-contain" />
          <p className="flex cursor-pointer truncate text-base font-bold text-white sm:text-[18px]">
            {config.html.title}
          </p>
        </Link>

        <ul className="hidden list-none flex-row items-center gap-7 sm:flex lg:gap-10">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`cursor-pointer whitespace-nowrap text-[15px] font-medium transition-colors duration-200 lg:text-[17px] ${
                active === nav.id
                  ? "text-[#c4b5fd]"
                  : "text-[#cbd5e1] hover:text-white"
              }`}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        <div className="flex flex-1 items-center justify-end sm:hidden">
          <button
            type="button"
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggle}
            className="rounded-lg border border-white/15 bg-white/5 p-2 transition-colors hover:border-[#a78bfa]/60 hover:bg-white/10"
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="h-6 w-6 object-contain"
            />
          </button>

          <div
            className={`${!toggle ? "hidden" : "flex"} absolute right-4 top-[4.5rem] z-10 min-w-[170px] rounded-xl border border-[#a78bfa]/30 bg-[#100a20]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl`}
          >
            <ul className="flex flex-1 list-none flex-col items-start justify-end gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`cursor-pointer font-poppins text-[15px] font-medium transition-colors hover:text-white ${
                    active === nav.id ? "text-[#c4b5fd]" : "text-[#cbd5e1]"
                  }`}
                  onClick={() => {
                    setToggle(false);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
