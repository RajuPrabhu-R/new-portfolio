import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import TechIcon from "../components/Models/TechLogos/TechIcon.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { techStackIcons } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".tech-card-item",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-spacing relative overflow-hidden"
    >
      <div className="editorial-container space-y-14">
        <SectionHeader
          index="04"
          sub="Technical Arsenal"
          title="Preferred"
          accent="Tech Stack"
          caption="Interactive 3D models representing the core technologies I use to architect interfaces and motion systems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {techStackIcons.map((icon) => (
            <div
              key={icon.name}
              data-cursor="DRAG 3D"
              className="tech-card-item group relative rounded-3xl border border-white/10 bg-[#0c0c10] overflow-hidden p-7 sm:p-8 flex flex-col justify-between min-h-[430px] transition-colors duration-500 hover:border-[#d4ff3f]/40"
            >
              {/* Hover rising ambient studio glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[radial-gradient(circle_at_50%_75%,rgba(212,255,63,0.1),transparent_70%)]"
              />

              {/* Top metadata */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8e8d8a]">
                  {icon.index} // INTERACTIVE 3D
                </span>
                <span className="size-2 rounded-full bg-white/20 group-hover:bg-[#d4ff3f] transition-colors" />
              </div>

              {/* 3D Canvas Stage */}
              <div className="relative z-10 h-56 sm:h-64 w-full my-2 cursor-grab active:cursor-grabbing">
                <TechIcon model={icon} />
              </div>

              {/* Bottom labels */}
              <div className="relative z-10 space-y-4 pt-5 border-t border-white/10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#f2efe9] tracking-tight">
                    {icon.name}
                  </h3>
                  <p className="text-sm text-[#8e8d8a] mt-1">{icon.role}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {icon.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono-tech text-[10px] text-[#f2efe9]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
