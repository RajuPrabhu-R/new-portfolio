import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { words } from "../constants/index.js";
import Button from "../components/Button.jsx";
import Magnetic from "../components/Magnetic.jsx";
import HeroExperience from "../components/HeroModels/HeroExperience.jsx";
import AnimatedCounter from "../components/AnimatedCounter.jsx";
import CodeScroller from "../components/CodeScroller.jsx";
import { scrollToTarget } from "../utils/scroll.js";

const Hero = ({ ready = true }) => {
  const heroRef = useRef(null);
  const loopingWords = [...words, words[0]];

  useGSAP(
    () => {
      if (!ready) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".hero-stagger",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: heroRef, dependencies: [ready] }
  );

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    scrollToTarget(targetId);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden pt-24 md:pt-28 pb-6"
    >
      {/* Atmospheric studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(157,78,221,0.16)_0%,rgba(212,255,63,0.05)_38%,transparent_72%)]"
      />

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-[72vh]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="hero-stagger inline-flex items-center gap-3 w-fit px-4 py-1.5 rounded-full border border-white/12 bg-white/[0.03] backdrop-blur-md">
              <span className="size-2 rounded-full bg-[#d4ff3f]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#f2efe9]/85">
                Creative Frontend &amp; Interactive 3D Developer
              </span>
            </div>

            <div className="hero-stagger">
              <h1 className="font-display font-bold text-[clamp(2.5rem,5.8vw,5.15rem)] leading-[1.02] tracking-[-0.03em] text-[#f2efe9]">
                <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span>Shaping</span>
                  <span className="hero-word-window rounded-full border border-[#d4ff3f]/40 bg-[#d4ff3f]/10 px-4 sm:px-5 shadow-[0_0_30px_rgba(212,255,63,0.12)]">
                    <span className="hero-word-track">
                      {loopingWords.map((word, i) => (
                        <span
                          key={`${word.text}-${i}`}
                          className="hero-word-item gap-2.5"
                        >
                          <img
                            src={word.imgPath}
                            alt={word.text}
                            className="size-6 sm:size-8 p-1 rounded-full bg-[#d4ff3f] object-contain shrink-0"
                          />
                          <span className="font-serif-editorial italic font-normal text-[#d4ff3f] tracking-normal">
                            {word.text}
                          </span>
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
                <span className="block mt-2">
                  into{" "}
                  <span className="font-serif-editorial italic font-normal text-[#f2efe9]/95">
                    Real Projects
                  </span>
                </span>
                <span className="block mt-1 text-[#8e8d8a]">
                  that Deliver Results.
                </span>
              </h1>
            </div>

            <p className="hero-stagger max-w-xl text-base sm:text-lg text-[#b6b4ae] leading-relaxed font-light">
              Hi, I&apos;m{" "}
              <span className="text-[#f2efe9] font-medium">Raju Prabhu</span> —
              crafting high-performance React applications, expressive GSAP
              motion choreography, and interactive Three.js web experiences.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <Button text="See My Work" targetId="#work" variant="primary" />

              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, "#contact")}
                  data-cursor="CONTACT"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/15 bg-white/[0.03] text-sm sm:text-base text-[#f2efe9] hover:border-[#d4ff3f] hover:text-[#d4ff3f] transition-colors"
                >
                  <span>Start a Conversation</span>
                  <span>↗</span>
                </a>
              </Magnetic>
            </div>

            {/* Minimal Scroll Cue */}
            <div className="hero-stagger hidden sm:flex items-center gap-3 pt-2">
              <a
                href="#work"
                onClick={(e) => scrollToSection(e, "#work")}
                className="group inline-flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8e8d8a] hover:text-[#d4ff3f] transition-colors"
              >
                <span className="relative flex h-6 w-3.5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-[#d4ff3f]">
                  <span className="size-1 rounded-full bg-[#d4ff3f] animate-bounce" />
                </span>
                <span>Scroll to Explore</span>
              </a>
            </div>
          </div>

          {/* Right Interactive 3D Room Stage */}
          <div className="lg:col-span-5 relative">
            <div
              data-cursor="DRAG 3D"
              className="relative h-[400px] sm:h-[490px] lg:h-[580px] w-full rounded-3xl border border-white/12 bg-[#0a0a0e]/85 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
            >
              {/* Subtle inner glow ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5"
              />

              {/* Corner HUD metadata */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#f2efe9]/85">
                  WEBGL STUDIO // 01
                </span>
                <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#d4ff3f]/30 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4ff3f]">
                  Drag to Orbit
                </span>
              </div>

              {/* 3D Canvas */}
              <div className="w-full h-full cursor-grab active:cursor-grabbing">
                <HeroExperience />
              </div>

              {/* Bottom corner telemetry */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8e8d8a]">
                <span>R3F • THREE.JS</span>
                <span>INTERACTIVE SCENE</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060608]/95 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Swiss-Grid Metrics Strip */}
      <AnimatedCounter />

      {/* Dual-Band Code & Capabilities Scroller */}
      <CodeScroller />
    </section>
  );
};

export default Hero;
