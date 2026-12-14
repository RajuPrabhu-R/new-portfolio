import { useEffect, useState } from "react";
import { navLinks } from "../constants/index.js";
import { scrollToTarget } from "../utils/scroll.js";
import Magnetic from "./Magnetic.jsx";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    let rafId = 0;
    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToTarget(targetId);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[120] px-4 sm:px-8 pt-4 transition-all duration-500 pointer-events-none">
        <div
          className={`mx-auto pointer-events-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-5xl rounded-full px-5 sm:px-7 py-3 glass-surface shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
              : "max-w-[1440px] rounded-2xl px-2 sm:px-4 py-3 bg-transparent border border-transparent"
          }`}
        >
          {/* Brand + Live Status */}
          <div className="flex items-center gap-4">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="group flex items-center gap-2.5"
              data-cursor="HOME"
            >
              <span className="size-8 rounded-full bg-[#f2efe9] text-[#060608] font-display font-extrabold text-xs flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#d4ff3f]">
                RP
              </span>
              <span className="font-display font-bold tracking-tight text-sm sm:text-base text-[#f2efe9]">
                Raju Prabhu<span className="text-[#d4ff3f]">.</span>
              </span>
            </a>

            <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-white/10 font-mono-tech text-[11px] text-[#8e8d8a]">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4ff3f] opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-[#d4ff3f]" />
              </span>
              <span className="uppercase tracking-[0.14em]">
                Available • {istTime}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ name, link }) => (
              <a
                key={name}
                href={link}
                onClick={(e) => handleNavClick(e, link)}
                className="group flex items-center gap-1.5 text-sm text-[#f2efe9]/80 hover:text-[#f2efe9] transition-colors"
              >
                
                <span className="roll-link h-[1.15em]">
                  <span className="roll-link-inner">
                    <span className="block">{name}</span>
                    <span className="block text-[#d4ff3f]">{name}</span>
                  </span>
                </span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.22}>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                data-cursor="TALK"
                className="group hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f2efe9] text-[#060608] font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 hover:bg-[#d4ff3f]"
              >
                <span className="roll-link h-[1.15em]">
                  <span className="roll-link-inner">
                    <span className="block font-semibold">Let&apos;s Talk</span>
                    <span className="block font-semibold">Let&apos;s Talk</span>
                  </span>
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </Magnetic>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden size-10 rounded-full border border-white/15 bg-white/[0.04] flex flex-col items-center justify-center gap-1.5 text-[#f2efe9]"
            >
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-[115] bg-[#060608]/95 backdrop-blur-md lg:hidden transition-opacity duration-300 flex flex-col justify-between p-6 pt-28 pb-10 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#8e8d8a]">
            Navigation
          </p>
          {navLinks.map(({ name, link }) => (
            <a
              key={name}
              href={link}
              onClick={(e) => handleNavClick(e, link)}
              className="flex items-baseline gap-4 py-2 border-b border-white/10 group"
            >
              {/* <span className="font-mono-tech text-xs text-[#d4ff3f]">
                {index}
              </span> */}
              <span className="font-display text-4xl font-bold text-[#f2efe9] group-hover:text-[#d4ff3f] transition-colors">
                {name}
              </span>
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="mt-4 inline-flex items-center justify-between px-6 py-4 rounded-full bg-[#d4ff3f] text-[#060608] font-display font-bold text-lg"
          >
            <span>Start a Project</span>
            <span>↗</span>
          </a>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-5">
          <p className="font-mono-tech text-xs text-[#8e8d8a]">
            rajuprabhu334381470@gmail.com
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#d4ff3f]">
            Open for Frontend & Interactive 3D Roles
          </p>
        </div>
      </div>
    </>
  );
};

export default NavBar;
