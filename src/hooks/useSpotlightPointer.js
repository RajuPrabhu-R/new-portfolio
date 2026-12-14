import { useCallback, useEffect, useRef } from "react";

export const useSpotlightPointer = () => {
  const cardRef = useRef(null);
  const rafRef = useRef(0);
  const coordsRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = useCallback((e) => {
    coordsRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = coordsRef.current.x - rect.left;
      const y = coordsRef.current.y - rect.top;
      const angle =
        ((Math.atan2(y - rect.height / 2, x - rect.width / 2) * 180) /
          Math.PI +
          360) %
        360;

      el.style.setProperty("--start", String(angle + 60));
      el.style.setProperty("--mouse-x", `${x}px`);
      el.style.setProperty("--mouse-y", `${y}px`);
    });
  }, []);

  return { cardRef, handleMouseMove };
};
