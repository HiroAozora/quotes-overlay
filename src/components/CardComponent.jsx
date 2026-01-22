import { motion } from "framer-motion";

const cardVariants = {
  hidden: (direction) => ({
    x: direction === "left" ? -100 : 100,
    opacity: 0,
    skewX: "-15deg",
  }),
  visible: {
    x: 0,
    opacity: 1,
    skewX: "-15deg",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
    },
  },
  exit: (direction) => ({
    x: direction === "left" ? -100 : 100,
    opacity: 0,
    skewX: "-15deg",
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  }),
};

export default function CardComponent({ quote, side }) {
  const isLeft = side === "left";
  const direction = isLeft ? "left" : "right";
  const borderColor = isLeft ? "var(--color-emerald-light)" : "var(--color-emerald)";

  return (
    <motion.div
      custom={direction}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`
        relative w-[500px] h-[180px] 
        flex flex-col justify-center px-12 
        border-2 border-white/10
        shadow-[0_0_40px_rgba(16,185,129,0.2)]
        overflow-hidden
        ${isLeft ? "items-end text-right" : "items-start text-left"}
        bg-gray-900/80 backdrop-blur-xl
      `}
      style={{
        borderLeft: isLeft ? "none" : `4px solid ${borderColor}`,
        borderRight: isLeft ? `4px solid ${borderColor}` : "none",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 pointer-events-none" />

      {/* Anti-skew wrapper for text content */}
      <div className="skew-x-[15deg] z-10">
        <p className="text-2xl font-semibold italic text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          "{quote}"
        </p>
      </div>

      {/* Corner accents */}
      <div
        className="absolute top-0 w-12 h-1 bg-emerald/50"
        style={{ [isLeft ? "right" : "left"]: 0 }}
      />
      <div
        className="absolute bottom-0 w-12 h-1 bg-emerald/50"
        style={{ [isLeft ? "right" : "left"]: 0 }}
      />
    </motion.div>
  );
}

