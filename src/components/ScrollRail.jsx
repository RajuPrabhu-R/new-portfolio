import { useEffect, useRef, useState } from "react";
import { scrollToTarget } from "../utils/scroll.js";

const SECTIONS = [
  { id: "#hero", code: "00", label: "Index" },
  { id: "#work", code: "01", label: "Work" },
  { id: "#approach", code: "02", label: "Approach" },
  { id: "#experience", code: "03", label: "Experience" },
  { id: "#skills", code: "04", label: "Stack" },
  { id: "#contact", code: "05", label: "Contact" },
];

const ScrollRail = () => {
  const [activeId, setActiveId] = useState("#hero");
  const activeIdRef = useRef("#hero");
  const percentRef = useRef(null);

  useEffect(() => {
    let maxScroll = 0;
    let triggerOffset = window.innerHeight * 0.4;
    let sectionOffsets = [];
    let rafId = 0;

    const measure = () => {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      triggerOffset = window.innerHeight * 0.4;
      sectionOffsets = SECTIONS.map((sec) => {
        const el = document.querySelector(sec.id);
        return {
          id: sec.id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Infinity,
        };
      });
    };

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const pct =
        maxScroll > 0
          ? Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)))
          : 0;

      if (percentRef.current) {
        percentRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }

      const triggerPoint = scrollY + triggerOffset;
      let current = SECTIONS[0].id;
      for (const sec of sectionOffsets) {
        if (sec.top <= triggerPoint) {
          current = sec.id;
        }
      }

      if (current !== activeIdRef.current) {
        activeIdRef.current = current;
        setActiveId(current);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      measure();
      scheduleUpdate();
    };

    measure();
    update();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(document.documentElement);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <aside
      aria-label="Section scroller"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-[110] hidden xl:flex flex-col items-center gap-3 py-3.5 px-2 rounded-full glass-surface shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex flex-col items-center gap-2.5">
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToTarget(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group relative flex items-center justify-center size-5 cursor-pointer"
            >
              <span
                className={`pointer-events-none absolute right-8 px-2.5 py-1 rounded-full bg-[#0c0c10] border border-white/15 font-mono-tech text-[10px] uppercase tracking-[0.16em] whitespace-nowrap opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${
                  isActive ? "text-[#d4ff3f] border-[#d4ff3f]/40" : "text-[#f2efe9]/85"
                }`}
              >
                {sec.code} {sec.label}
              </span>

              <span
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2 h-4 bg-[#d4ff3f] shadow-[0_0_12px_rgba(212,255,63,0.7)]"
                    : "size-1.5 bg-white/30 group-hover:bg-[#f2efe9] group-hover:scale-125"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="w-4 h-px bg-white/15" />

      <span
        ref={percentRef}
        className="font-mono-tech text-[9px] tabular-nums tracking-wider text-[#d4ff3f]"
      >
        00%
      </span>
    </aside>
  );
};

export default ScrollRail;
