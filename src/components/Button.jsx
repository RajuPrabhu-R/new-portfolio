import Magnetic from "./Magnetic.jsx";
import { scrollToTarget } from "../utils/scroll.js";

const Button = ({ text, className = "", targetId = "#work", variant = "primary" }) => {
  const handleClick = (e) => {
    e.preventDefault();
    scrollToTarget(targetId);
  };

  const styles =
    variant === "primary"
      ? "bg-[#f2efe9] text-[#060608] hover:bg-[#d4ff3f]"
      : "bg-white/[0.04] text-[#f2efe9] border border-white/15 hover:border-[#d4ff3f] hover:text-[#d4ff3f]";

  return (
    <Magnetic strength={0.25}>
      <a
        href={targetId}
        onClick={handleClick}
        data-cursor="EXPLORE"
        className={`group relative inline-flex items-center justify-between gap-4 px-7 py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 ${styles} ${className}`}
      >
        <span className="roll-link h-[1.2em]">
          <span className="roll-link-inner">
            <span className="block font-semibold tracking-wide">{text}</span>
            <span className="block font-semibold tracking-wide">{text}</span>
          </span>
        </span>
        <span className="size-8 rounded-full bg-black/10 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
          <img
            src="/images/arrow-down.svg"
            alt=""
            className={`size-3.5 ${variant === "primary" ? "invert-0" : "invert"}`}
          />
        </span>
      </a>
    </Magnetic>
  );
};

export default Button;
