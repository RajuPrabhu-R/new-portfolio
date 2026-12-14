import { SocialImgs, navLinks } from "../constants/index.js";
import Magnetic from "../components/Magnetic.jsx";
import { scrollToTarget, scrollToTop } from "../utils/scroll.js";

const Footer = () => {
  const handleNav = (e, href) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="border-t border-white/10 bg-[#050507] pt-16 pb-10 overflow-hidden">
      <div className="editorial-container space-y-16">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#d4ff3f]">
              [ PORTFOLIO — 2026 ]
            </span>
            <p className="text-lg sm:text-xl text-[#f2efe9] font-light leading-relaxed max-w-md">
              Designing &amp; engineering expressive web interfaces with React,
              Three.js, and GSAP motion.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
              Sitemap
            </p>
            <ul className="space-y-2">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    onClick={(e) => handleNav(e, item.link)}
                    className="text-sm text-[#f2efe9]/75 hover:text-[#d4ff3f] transition-colors"
                  >
                    {item.index} — {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col md:items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              {SocialImgs.map((social) => (
                <Magnetic key={social.name} strength={0.25}>
                  <a
                    href={social.url}
                    onClick={(e) => handleNav(e, social.url)}
                    aria-label={social.name}
                    className="size-11 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center hover:border-[#d4ff3f] hover:bg-[#d4ff3f]/10 transition-colors"
                  >
                    <img
                      src={social.imgPath}
                      alt={social.name}
                      className="size-4 object-contain"
                    />
                  </a>
                </Magnetic>
              ))}
            </div>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="TOP"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] font-mono-tech text-xs uppercase tracking-[0.18em] text-[#f2efe9] hover:border-[#d4ff3f] hover:text-[#d4ff3f] transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <span>↑</span>
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="pt-4 border-t border-white/10">
          <div className="font-display font-extrabold text-[clamp(2.8rem,11.5vw,10.5rem)] leading-[0.88] tracking-[-0.04em] text-[#f2efe9] select-none text-center md:text-left">
            RAJU PRABHU<span className="text-[#d4ff3f]">.</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 font-mono-tech text-[11px] text-[#8e8d8a]">
          <p>
            © {new Date().getFullYear()} Raju Prabhu. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">
            Crafted with React • Three.js • GSAP
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
