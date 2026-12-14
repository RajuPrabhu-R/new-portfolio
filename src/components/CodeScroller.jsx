import { marqueeSkills } from "../constants/index.js";

const CODE_SNIPPETS = [
  { kw: "const", text: "scene = new THREE.PerspectiveCamera(45, aspect, 0.1, 100)" },
  { kw: "gsap", text: ".to('.reveal', { y: 0, ease: 'expo.out', stagger: 0.08 })" },
  { kw: "ScrollTrigger", text: ".config({ ignoreMobileResize: true })" },
  { kw: "<Canvas", text: "dpr={[1, 2]} shadows camera={{ position: [0, 0, 15] }} />" },
  { kw: "export", text: "const Portfolio = () => <InteractiveExperience />" },
  { kw: "useFrame", text: "((state, delta) => mesh.rotation.y += delta * 0.4)" },
];

const CodeScroller = () => {
  return (
    <div className="mt-14 border-y border-white/10 bg-[#08080b] overflow-hidden select-none">
      {/* Row 1: Live Code Syntax Scroller */}
      <div className="relative py-3 border-b border-white/[0.07] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#08080b] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#08080b] to-transparent"
        />

        <div className="marquee-track flex items-center gap-8">
          {[...CODE_SNIPPETS, ...CODE_SNIPPETS].map((item, idx) => (
            <div
              key={`${item.kw}-${idx}`}
              className="flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] font-mono-tech text-[11px] sm:text-xs whitespace-nowrap"
            >
              <span className="size-1.5 rounded-full bg-[#4cc9f0]" />
              <span className="text-[#d4ff3f] font-medium">{item.kw}</span>
              <span className="text-[#f2efe9]/65">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Opposing Editorial Capabilities Scroller */}
      <div className="relative py-4 overflow-hidden bg-[#0a0a0e]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#0a0a0e] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#0a0a0e] to-transparent"
        />

        <div className="marquee-track-reverse flex items-center gap-10">
          {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
            <div key={`${skill}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.2em] text-[#f2efe9]/80 whitespace-nowrap">
                {skill}
              </span>
              <span className="text-[#d4ff3f] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CodeScroller;
