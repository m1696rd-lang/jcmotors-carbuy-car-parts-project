import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Entrada única al hacer scroll; misma duración y curva en todo el sitio. */
const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -60px 0px" }}
    transition={{ duration: 0.55, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({
  eyebrow,
  title,
  accent,
  text,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  text?: string;
}) => (
  <Reveal className="text-center mb-12 md:mb-16">
    <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">{eyebrow}</p>
    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
      {title}
      <br />
      <span className="text-gradient-red">{accent}</span>
    </h2>
    {text && <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto leading-relaxed">{text}</p>}
  </Reveal>
);

export default Reveal;
