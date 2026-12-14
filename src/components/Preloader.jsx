import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import gsap from "gsap";

const PHASES = [
  { threshold: 0, label: "01 // BOOTING CORE RUNTIME" },
  { threshold: 30, label: "02 // HYDRATING 3D WEBGL STAGE" },
  { threshold: 65, label: "03 // CHOREOGRAPHING MOTION" },
  { threshold: 96, label: "04 // EXPERIENCE READY" },
];

const ORBIT_RADIUS = 54;
const ORBIT_CIRCUMFERENCE = 2 * Math.PI * ORBIT_RADIUS;

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const curtainRef = useRef(null);
  const curvePathRef = useRef(null);
  const accentPathRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const barGlowRef = useRef(null);
  const arcRef = useRef(null);
  const phaseRef = useRef(null);
  const assetRef = useRef(null);
  const statusPillRef = useRef(null);
  const statusTextRef = useRef(null);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const { active, progress, total, item } = useProgress();
  const progressStateRef = useRef({ active, progress, total, item });
  progressStateRef.current = { active, progress, total, item };

  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

    // Lock scroll while the preloader curtain is active
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const unlockScroll = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    const ctx = gsap.context(() => {
      // Masked editorial entrance
      gsap.fromTo(
        ".preloader-line",
        { yPercent: 120, rotate: 1.5, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          delay: 0.08,
        }
      );

      gsap.fromTo(
        ".preloader-fade",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.15,
        }
      );

      gsap.fromTo(
        ".preloader-grid-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.0,
          stagger: 0.08,
          ease: "power3.inOut",
        }
      );
    }, containerRef);

    let fontsReady = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const startTime = performance.now();
    const MIN_DURATION_MS = 1750;
    const MAX_WAIT_MS = 4500;

    let displayValue = 0;
    let lastPhaseIdx = -1;
    let exiting = false;
    let revealed = false;

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      unlockScroll();
      onCompleteRef.current?.();
    };

    const updateCurvePaths = (bend) => {
      const dFill = `M 0 0 L 1440 0 L 1440 0 Q 720 ${bend} 0 0 Z`;
      const dStroke = `M 0 0 Q 720 ${bend} 1440 0`;
      if (curvePathRef.current) {
        curvePathRef.current.setAttribute("d", dFill);
      }
      if (accentPathRef.current) {
        accentPathRef.current.setAttribute("d", dStroke);
      }
    };

    const runExitSequence = () => {
      if (exiting) return;
      exiting = true;

      if (containerRef.current) {
        containerRef.current.style.pointerEvents = "none";
      }

      if (statusTextRef.current) {
        statusTextRef.current.textContent = "SYSTEM READY // 100%";
      }
      if (statusPillRef.current) {
        statusPillRef.current.classList.add("text-[#d4ff3f]", "border-[#d4ff3f]/50");
      }

      const curveState = { bend: 0 };
      const exitDistance = window.innerHeight + 240;

      const exitTl = gsap.timeline({
        onComplete: () => {
          triggerReveal();
          setDone(true);
        },
      });

      exitTl
        // Brief beat at 100%
        .to({}, { duration: 0.18 })
        // Tuck typography upward into masks
        .to(".preloader-line", {
          yPercent: -120,
          opacity: 0,
          duration: 0.48,
          stagger: 0.04,
          ease: "power3.in",
        })
        .to(
          ".preloader-fade",
          {
            opacity: 0,
            y: -14,
            duration: 0.36,
            ease: "power2.in",
          },
          "<"
        )
        // Curved SVG curtain wipe upward
        .to(
          curtainRef.current,
          {
            y: -exitDistance,
            duration: 0.92,
            ease: "power4.inOut",
          },
          "-=0.16"
        )
        // Elastic arch along bottom edge during lift
        .to(
          curveState,
          {
            bend: 300,
            duration: 0.46,
            ease: "power2.out",
            onUpdate: () => updateCurvePaths(curveState.bend),
          },
          "<"
        )
        .to(
          accentPathRef.current,
          {
            opacity: 0.85,
            duration: 0.2,
            ease: "power2.out",
          },
          "<"
        )
        .to(
          curveState,
          {
            bend: 0,
            duration: 0.46,
            ease: "power2.in",
            onUpdate: () => updateCurvePaths(curveState.bend),
          },
          "<+=0.46"
        )
        .to(
          accentPathRef.current,
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
          },
          "<+=0.2"
        )
        // Reveal Hero slightly before curtain clears viewport for seamless overlap
        .call(triggerReveal, null, "<+=0.02");
    };

    const tick = () => {
      if (exiting) return;

      const elapsed = performance.now() - startTime;
      const timeProgress = Math.min(1, elapsed / MIN_DURATION_MS);
      const easedTime =
        1 - Math.pow(1 - timeProgress, 3); // smooth cubic progress curve

      const { active: threeActive, progress: threeProgress, total: threeTotal, item: currentItem } =
        progressStateRef.current;

      const threeReady = !threeActive && (threeTotal === 0 || threeProgress >= 100);
      const timedOut = elapsed >= MAX_WAIT_MS;
      const allReady = (fontsReady && threeReady && elapsed >= MIN_DURATION_MS) || timedOut;

      // Compute target between 0 and 100
      let target;
      if (allReady) {
        target = 100;
      } else {
        const assetScore = threeTotal > 0 ? threeProgress : easedTime * 100;
        const blended = Math.min(easedTime * 100, assetScore * 0.55 + easedTime * 45);
        target = Math.min(96, Math.max(displayValue, blended));
      }

      // Smooth damped interpolation
      displayValue += (target - displayValue) * (allReady ? 0.22 : 0.14);
      if (allReady && displayValue >= 99.45) {
        displayValue = 100;
      }

      const rounded = Math.min(100, Math.round(displayValue));
      const ratio = rounded / 100;

      if (countRef.current) {
        countRef.current.textContent = String(rounded).padStart(3, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (barGlowRef.current) {
        barGlowRef.current.style.left = `${rounded}%`;
      }
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(
          ORBIT_CIRCUMFERENCE * (1 - ratio)
        );
      }

      // Phase label updates without React re-render
      let phaseIdx = 0;
      for (let i = PHASES.length - 1; i >= 0; i--) {
        if (rounded >= PHASES[i].threshold) {
          phaseIdx = i;
          break;
        }
      }
      if (phaseIdx !== lastPhaseIdx && phaseRef.current) {
        lastPhaseIdx = phaseIdx;
        phaseRef.current.textContent = PHASES[phaseIdx].label;
      }

      if (assetRef.current && currentItem) {
        const cleanName = currentItem.split("/").pop() || currentItem;
        assetRef.current.textContent = `STREAMING // ${cleanName.toUpperCase()}`;
      }

      if (rounded >= 100 && allReady) {
        gsap.ticker.remove(tick);
        runExitSequence();
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
      unlockScroll();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] select-none overflow-visible"
    >
      <div
        ref={curtainRef}
        className="relative w-full h-dvh bg-[#060608] text-[#f2efe9] flex flex-col justify-between p-6 sm:p-8 lg:p-12 editorial-grid-bg"
      >
        {/* Subtle ambient studio glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(760px,92vw)] h-[min(460px,60vh)] rounded-full bg-[radial-gradient(circle,rgba(212,255,63,0.08)_0%,rgba(124,92,255,0.1)_42%,transparent_72%)]" />
          {/* Architectural vertical guide lines */}
          <div className="preloader-grid-line origin-top hidden md:block absolute top-0 bottom-0 left-[14%] w-px bg-white/[0.04]" />
          <div className="preloader-grid-line origin-top hidden md:block absolute top-0 bottom-0 right-[14%] w-px bg-white/[0.04]" />
        </div>

        {/* Top Editorial Telemetry Bar */}
        <div className="preloader-fade relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="size-7 rounded-full bg-[#f2efe9] text-[#060608] font-display font-extrabold text-[11px] flex items-center justify-center">
              RP
            </span>
            <div className="flex flex-col">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#f2efe9]">
                RAJU PRABHU®
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#8e8d8a]">
                CREATIVE DEVELOPER
              </span>
            </div>
          </div>

          <div
            ref={statusPillRef}
            className="hidden sm:inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.03] font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#f2efe9]/80 transition-colors duration-300"
          >
            <span className="size-1.5 rounded-full bg-[#d4ff3f] animate-pulse" />
            <span ref={statusTextRef}>PORTFOLIO // EDITION 2026</span>
          </div>

          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8e8d8a] text-right">
            <span className="block text-[#f2efe9]/80">WEBGL • GSAP</span>
            <span className="block">60FPS TARGET</span>
          </div>
        </div>

        {/* Centerpiece — Kinetic Masked Statement + Precision Orbital Reticle */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto py-6">
          {/* Orbital Progress Reticle */}
          <div className="preloader-fade relative mb-6 sm:mb-8 flex items-center justify-center">
            <svg
              className="size-24 sm:size-28 -rotate-90"
              viewBox="0 0 124 124"
            >
              <circle
                cx="62"
                cy="62"
                r={ORBIT_RADIUS}
                fill="none"
                stroke="rgba(242,239,233,0.1)"
                strokeWidth="1.25"
              />
              <circle
                ref={arcRef}
                cx="62"
                cy="62"
                r={ORBIT_RADIUS}
                fill="none"
                stroke="#d4ff3f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ORBIT_CIRCUMFERENCE}
                strokeDashoffset={ORBIT_CIRCUMFERENCE}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.26em] text-[#8e8d8a]">
                INDEX
              </span>
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#f2efe9]">
                01<span className="text-[#d4ff3f]">.</span>
              </span>
            </div>
          </div>

          {/* Masked Kinetic Typography */}
          <div className="text-center space-y-1 sm:space-y-2 max-w-4xl">
            <div className="overflow-hidden">
              <div className="preloader-line flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-5">
                <span className="font-display font-bold uppercase text-[clamp(2rem,6.4vw,5.4rem)] leading-[0.95] tracking-[-0.04em] text-[#f2efe9]">
                  Shaping
                </span>
                <span className="font-serif-editorial italic font-normal text-[clamp(2.25rem,7vw,5.9rem)] leading-[0.95] text-[#d4ff3f]">
                  Interactive
                </span>
              </div>
            </div>

            <div className="overflow-hidden">
              <div className="preloader-line flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-5">
                <span className="font-serif-editorial italic font-normal text-[clamp(2.25rem,7vw,5.9rem)] leading-[0.95] text-[#f2efe9]/75">
                  Digital
                </span>
                <span className="font-display font-bold uppercase text-[clamp(2rem,6.4vw,5.4rem)] leading-[0.95] tracking-[-0.04em] text-[#f2efe9]">
                  Spaces
                </span>
              </div>
            </div>
          </div>

          {/* Live Phase Indicator */}
          <div className="preloader-fade mt-5 sm:mt-7 flex items-center gap-3">
            <span className="h-px w-6 sm:w-10 bg-white/20" />
            <p
              ref={phaseRef}
              className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#d4ff3f]"
            >
              01 // BOOTING CORE RUNTIME
            </p>
            <span className="h-px w-6 sm:w-10 bg-white/20" />
          </div>
        </div>

        {/* Bottom Swiss-Grid Progress & Oversized Counter */}
        <div className="preloader-fade relative z-10 w-full space-y-4">
          <div className="flex items-end justify-between gap-6">
            <div className="space-y-1.5 max-w-xs sm:max-w-md">
              <p
                ref={assetRef}
                className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8e8d8a] truncate"
              >
                REACT • THREE.JS • GSAP
              </p>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#f2efe9]/50">
                HOLD STEADY — PREPARING SCENE
              </p>
            </div>

            <div className="overflow-hidden">
              <div className="preloader-line flex items-baseline gap-1.5 leading-none">
                <span
                  ref={countRef}
                  className="font-display text-[clamp(3.25rem,9vw,6.8rem)] font-bold leading-[0.86] tracking-[-0.05em] tabular-nums text-[#f2efe9]"
                >
                  000
                </span>
                <span className="font-serif-editorial italic text-2xl sm:text-4xl text-[#d4ff3f]">
                  %
                </span>
              </div>
            </div>
          </div>

          {/* Hairline Progress Track with Tick Marks */}
          <div className="relative w-full">
            <div className="relative w-full h-[2px] bg-white/10 overflow-visible rounded-full">
              <div
                ref={barRef}
                className="h-full w-full bg-[#d4ff3f] origin-left scale-x-0 rounded-full"
              />
              <span
                ref={barGlowRef}
                style={{ left: "0%" }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-2 rounded-full bg-[#d4ff3f] shadow-[0_0_14px_4px_rgba(212,255,63,0.65)]"
              />
            </div>

            <div className="mt-2.5 flex justify-between font-mono-tech text-[9px] uppercase tracking-[0.22em] text-[#8e8d8a]">
              <span>00</span>
              <span className="hidden sm:inline">25</span>
              <span>50</span>
              <span className="hidden sm:inline">75</span>
              <span className="text-[#f2efe9]/80">100</span>
            </div>
          </div>
        </div>

        {/* Elastic Curved Bottom SVG Wipe */}
        <svg
          className="pointer-events-none absolute top-[99.5%] left-0 w-full h-[140px] sm:h-[200px]"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          <path ref={curvePathRef} d="M 0 0 L 1440 0 L 1440 0 Q 720 0 0 0 Z" fill="#060608" />
          <path
            ref={accentPathRef}
            d="M 0 0 Q 720 0 1440 0"
            fill="none"
            stroke="#d4ff3f"
            strokeWidth="2.5"
            opacity="0"
          />
        </svg>
      </div>
    </div>
  );
};

export default Preloader;
