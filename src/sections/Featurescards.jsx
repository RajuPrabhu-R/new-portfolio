import SectionHeader from "../components/SectionHeader.jsx";
import { useSpotlightPointer } from "../hooks/useSpotlightPointer.js";
import { abilities, logoIconsList } from "../constants/index.js";

const SpotlightAbilityCard = ({ item }) => {
  const { cardRef, handleMouseMove } = useSpotlightPointer();

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="card rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-10 min-h-[300px]"
    >
      <div className="card-spotlight" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="size-14 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center p-3">
          <img
            src={item.imgPath}
            alt={item.title}
            className="w-full h-full object-contain"
          />
        </div>
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8e8d8a]">
          {item.index} // {item.tag}
        </span>
      </div>

      <div className="relative z-10 space-y-3">
        <h3 className="font-display text-2xl font-bold text-[#f2efe9] tracking-tight">
          {item.title}
        </h3>
        <p className="text-[#b6b4ae] text-base leading-relaxed font-light">
          {item.desc}
        </p>
      </div>
    </div>
  );
};

const Featurescards = () => {
  return (
    <section id="approach" className="section-spacing relative">
      <div className="editorial-container space-y-14">
        <SectionHeader
          index="02"
          sub="Methodology"
          title="Engineering with"
          accent="Intent"
          caption="Three core pillars guiding every interface, animation system, and production release."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {abilities.map((item) => (
            <SpotlightAbilityCard key={item.title} item={item} />
          ))}
        </div>

        {/* Monochrome Ecosystem / Brand Marquee */}
        <div className="pt-8">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8e8d8a]">
              Ecosystem &amp; Inspirations
            </span>
            <span className="font-mono-tech text-[11px] text-[#8e8d8a]">
              [ CONTINUOUS LOOP ]
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0d] py-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#0a0a0d] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#0a0a0d] to-transparent"
            />

            <div className="marquee-track flex items-center gap-16 px-8">
              {[...logoIconsList, ...logoIconsList].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="w-28 sm:w-32 shrink-0 flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                >
                  {/* <img
                    src={logo.imgPath}
                    alt={logo.name}
                    className="max-h-9 w-auto object-contain"
                  /> */}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featurescards;
