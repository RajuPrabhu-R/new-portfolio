import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { counterItems } from "../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const counterRef = useRef(null);
  const countersRef = useRef([]);

  useGSAP(
    () => {
      countersRef.current.forEach((counter, index) => {
        if (!counter) return;
        const numberElement = counter.querySelector(".counter-number");
        const item = counterItems[index];
        if (!numberElement || !item) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: item.value,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: counterRef.current,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            numberElement.textContent = `${Math.round(obj.val)}${item.suffix}`;
          },
        });
      });
    },
    { scope: counterRef }
  );

  return (
    <div id="counter" ref={counterRef} className="editorial-container mt-12 md:mt-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden bg-[#0c0c10]/80 backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {counterItems.map((item, index) => (
          <div
            key={item.label}
            ref={(el) => {
              countersRef.current[index] = el;
            }}
            className="p-6 sm:p-8 flex flex-col justify-between gap-4 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8e8d8a]">
                [ {item.code} ]
              </span>
              <span className="size-1.5 rounded-full bg-[#d4ff3f]/70" />
            </div>
            <div>
              <div className="counter-number font-display text-4xl sm:text-5xl font-bold text-[#f2efe9] tracking-tight tabular-nums">
                0{item.suffix}
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#8e8d8a] tracking-wide">
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
