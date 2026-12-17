import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeader from "../components/SectionHeader.jsx";
import Magnetic from "../components/Magnetic.jsx";
import { projects } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: "all", label: "All Works" },
  { id: "Fintech Interface", label: "Fintech" },
  { id: "Entertainment App", label: "Apps" },
  { id: "Editorial Web", label: "Editorial" },
];

const getDomain = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const hasMountedRef = useRef(false);
  const [activeFilter, setActiveFilter] = useState("all");

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".showcase-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".showcase-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeFilter]);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const featuredProject =
    activeFilter === "all"
      ? visibleProjects.find((p) => p.featured) || visibleProjects[0]
      : visibleProjects[0];

  const secondaryProjects =
    activeFilter === "all"
      ? visibleProjects.filter((p) => p.id !== featuredProject?.id)
      : visibleProjects.slice(1);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="section-spacing relative overflow-hidden"
    >
      <div className="editorial-container space-y-12">
        <SectionHeader
          index="01"
          sub="Selected Work"
          title="Featured"
          accent="Projects"
          caption="Production web applications crafted with modern React architecture, responsive design systems, and tactile UI polish."
        />

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full font-mono-tech text-xs uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-[#d4ff3f] text-[#060608] border-[#d4ff3f] font-semibold"
                      : "bg-white/[0.02] text-[#8e8d8a] border-white/10 hover:border-white/25 hover:text-[#f2efe9]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
            Showing {String(visibleProjects.length).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Primary Highlight Card */}
        {featuredProject && (
          <article className="showcase-card group rounded-3xl border border-white/10 bg-[#0c0c10] overflow-hidden transition-colors duration-500 hover:border-[#d4ff3f]/45">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <a
                href={featuredProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="VIEW"
                className="lg:col-span-7 relative overflow-hidden bg-[#101016] p-4 sm:p-7 flex flex-col justify-center"
              >
                <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#070709] shadow-2xl">
                  {/* Minimal Studio Browser Header */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#0d0d12]">
                    <div className="flex items-center gap-1.5">
                      {/* <span className="size-2 rounded-full bg-white/20" /> */}
                      {/* <span className="size-2 rounded-full bg-white/20" /> */}
                      {/* <span className="size-2 rounded-full bg-white/20" /> */}
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#8e8d8a] truncate max-w-[200px]">
                      {getDomain(featuredProject.liveUrl)}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#d4ff3f]">
                      LIVE ↗
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </a>

              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.2em] text-[#8e8d8a]">
                    <span className="text-[#d4ff3f]">
                      {featuredProject.index} / {featuredProject.category}
                    </span>
                    <span>{featuredProject.year}</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#f2efe9] tracking-tight">
                      {featuredProject.title}
                    </h3>
                    <p className="text-[#b6b4ae] text-base leading-relaxed font-light">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full border border-white/12 bg-white/[0.03] font-mono-tech text-[11px] text-[#f2efe9]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <Magnetic strength={0.2}>
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VIEW"
                      className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#f2efe9] text-[#060608] font-semibold text-sm hover:bg-[#d4ff3f] transition-colors"
                    >
                      <span>Launch Live Project</span>
                      <span>↗</span>
                    </a>
                  </Magnetic>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
                    Case Study
                  </span>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Case Studies Grid */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="showcase-card group rounded-3xl border border-white/10 bg-[#0c0c10] overflow-hidden flex flex-col justify-between transition-colors duration-500 hover:border-[#d4ff3f]/45"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="VIEW"
                  className="block p-4 sm:p-6 bg-[#101016]"
                >
                  <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#070709]">
                    <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-[#0d0d12]">
                      <div className="flex items-center gap-1.5">
                        {/* <span className="size-1.5 rounded-full bg-white/20" /> */}
                        {/* <span className="size-1.5 rounded-full bg-white/20" /> */}
                        {/* <span className="size-1.5 rounded-full bg-white/20" /> */}
                      </div>
                      <span className="font-mono-tech text-[10px] text-[#8e8d8a] truncate max-w-[180px]">
                        {getDomain(project.liveUrl)}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#d4ff3f]">
                        ↗
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                </a>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6 border-t border-white/10">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
                      <span className="text-[#d4ff3f]">
                        {project.index} / {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f2efe9] tracking-tight group-hover:text-[#d4ff3f] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#b6b4ae] leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.02] font-mono-tech text-[10px] text-[#f2efe9]/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VIEW"
                      className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#f2efe9] hover:text-[#d4ff3f] transition-colors"
                    >
                      <span>Visit</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ShowcaseSection;
