import { useSpotlightPointer } from "../hooks/useSpotlightPointer.js";

const GlowCard = ({ card, children, index }) => {
  const { cardRef, handleMouseMove } = useSpotlightPointer();

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="card timeline-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6"
    >
      <div className="card-spotlight" />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <img
                src="/images/star.png"
                key={i}
                alt="rating star"
                className="size-4 opacity-90"
              />
            ))}
          </div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8e8d8a]">
            ENDORSEMENT 0{index + 1}
          </span>
        </div>

        <p className="text-[#f2efe9]/85 text-base sm:text-lg leading-relaxed font-light">
          &ldquo;{card.review}&rdquo;
        </p>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/10">
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
