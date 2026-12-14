import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlowCard from "../components/GlowCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { expCards } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray(".exp-row");
      items.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 55%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-spacing relative overflow-hidden"
    >
      <div className="editorial-container space-y-16">
        <SectionHeader
          index="03"
          sub="Career Overview"
          title="Work"
          accent="Experience"
          caption="Timeline of engineering roles, product collaborations, and frontend performance initiatives."
        />

        <div className="relative">
          {/* Desktop Scroll-Driven Vertical Beam */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute left-[41.666%] top-2 bottom-2 w-px bg-white/10 -translate-x-1/2"
          >
            <div
              ref={lineRef}
              className="gradient-line w-full h-full origin-top scale-y-0"
            />
          </div>

          <div className="space-y-14 xl:space-y-24">
            {expCards.map((card, index) => (
              <div
                key={`${card.title}-${card.date}`}
                className="exp-row grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-14 items-start"
              >
                {/* Left Endorsement Card */}
                <div className="xl:col-span-5">
                  <GlowCard card={card} index={index}>
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={card.imgPath}
                        alt={card.title}
                        className="h-9 w-auto object-contain opacity-90"
                      />
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8e8d8a]">
                        Verified Role
                      </span>
                    </div>
                  </GlowCard>
                </div>

                {/* Right Role & Responsibilities */}
                <div className="xl:col-span-7 xl:pl-10 flex items-start gap-5 sm:gap-7 relative">
                  <div className="size-12 sm:size-16 shrink-0 rounded-2xl border border-white/15 bg-[#0c0c10] flex items-center justify-center p-2.5 shadow-[0_0_30px_rgba(212,255,63,0.08)]">
                    <img
                      src={card.logoPath}
                      alt={`${card.title} emblem`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f2efe9] tracking-tight">
                        {card.title}
                      </h3>
                      <span className="px-3.5 py-1 rounded-full border border-white/12 bg-white/[0.03] font-mono-tech text-[11px] text-[#d4ff3f]">
                        {card.date}
                      </span>
                    </div>

                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a] pt-1">
                      Key Responsibilities
                    </p>

                    <ul className="space-y-3">
                      {card.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-3 text-[#b6b4ae] text-base sm:text-lg font-light leading-relaxed"
                        >
                          <span className="mt-2.5 size-1.5 rounded-full bg-[#d4ff3f] shrink-0" />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
