import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const visibleRef = useRef(false);
  const labelRef = useRef("");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.06, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.06, ease: "power2.out" });

    const setCursorVisible = (next) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const onMove = (e) => {
      setCursorVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target =
        e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      const cursorLabel = target?.getAttribute("data-cursor") || "";
      if (labelRef.current !== cursorLabel) {
        labelRef.current = cursorLabel;
        setLabel(cursorLabel);
      }
    };

    const onLeave = () => setCursorVisible(false);
    const onEnter = () => setCursorVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[180] hidden md:flex items-center justify-center will-change-transform"
      >
        <div
          className={`w-9 h-9 rounded-full border border-[#f2efe9]/40 transition-[transform,opacity] duration-200 ease-out ${
            visible && !label ? "scale-100 opacity-100" : "scale-125 opacity-0"
          }`}
        />
        <div
          className={`absolute w-24 h-24 rounded-full bg-[#d4ff3f] text-[#060608] border border-[#d4ff3f] shadow-[0_0_24px_rgba(212,255,63,0.24)] flex items-center justify-center transition-[transform,opacity] duration-200 ease-out ${
            visible && label ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          {label && (
            <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] uppercase text-center px-2">
              {label}
            </span>
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[181] hidden md:block w-1.5 h-1.5 rounded-full bg-[#d4ff3f] transition-opacity duration-200 will-change-transform ${
          visible && !label ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
};

export default CustomCursor;
