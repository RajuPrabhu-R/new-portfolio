export const scrollToTarget = (targetId, offset = 72) => {
  if (!targetId || !targetId.startsWith("#")) return;
  const target = document.querySelector(targetId);
  if (!target) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - offset
  );

  window.scrollTo({
    top,
    behavior: prefersReduced ? "auto" : "smooth",
  });
};

export const scrollToTop = () => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? "auto" : "smooth",
  });
};
