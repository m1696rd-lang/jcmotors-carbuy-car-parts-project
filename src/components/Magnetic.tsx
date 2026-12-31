import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

/** Atracción muy sutil hacia el cursor; no hace nada con dedo ni con movimiento reducido. */
const Magnetic = ({ children, className }: { children: ReactNode; className?: string }) => {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.08);
    y.set((e.clientY - box.top - box.height / 2) * 0.15);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={reset} className={className}>
      {children}
    </motion.div>
  );
};

export default Magnetic;
