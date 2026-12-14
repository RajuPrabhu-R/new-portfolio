const SectionHeader = ({ index = "01", sub, title, accent, caption }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.03]">
          <span className="size-1.5 rounded-full bg-[#d4ff3f]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#f2efe9]/80">
            {index} — {sub}
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.98] text-[#f2efe9]">
          {title}{" "}
          {accent && (
            <span className="font-serif-editorial italic font-normal text-[#d4ff3f] tracking-normal">
              {accent}
            </span>
          )}
        </h2>
      </div>

      {caption && (
        <p className="max-w-sm text-sm md:text-base text-[#8e8d8a] leading-relaxed lg:text-right">
          {caption}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
