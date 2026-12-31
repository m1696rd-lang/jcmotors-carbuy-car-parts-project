import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MessageCircle, Search } from "lucide-react";
import heroImage from "@/assets/hero-car.jpg";
import Magnetic from "@/components/Magnetic";
import PartsSearch from "@/components/PartsSearch";
import { EASE } from "@/components/Reveal";
import WhatsAppMenu from "@/components/WhatsAppMenu";
import { useIsMobile } from "@/hooks/use-mobile";

const goToSearch = () => {
  document.getElementById("buscador")?.scrollIntoView({ behavior: "smooth" });
  document.getElementById("search-brand")?.focus({ preventScroll: true });
};

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const isMobile = useIsMobile();
  const parallax = !still && !isMobile;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const ringY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: EASE },
  });

  return (
    <section id="inicio" ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-background">
      <div className="absolute inset-0">
        <motion.img
          src={heroImage}
          alt=""
          style={{ y: parallax ? imageY : 0 }}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      </div>
      <motion.div
        aria-hidden
        style={{ y: parallax ? ringY : 0 }}
        className="hidden md:block pointer-events-none absolute -left-40 bottom-10 h-[420px] w-[620px] -rotate-[28deg] rounded-[50%] border-2 border-primary/20"
      />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />

      <div className="container relative z-10 pt-28 md:pt-32 pb-16 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div className="lg:self-center">
          <motion.p {...enter(0.1)} className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">
            Compromiso y calidad
          </motion.p>
          <motion.h1
            {...enter(0.2)}
            className="font-display text-5xl sm:text-6xl xl:text-8xl leading-none tracking-tight mb-6 text-foreground"
          >
            El repuesto que
            <br />
            <span className="text-gradient-red">tu carro necesita.</span>
          </motion.h1>
          <motion.p {...enter(0.3)} className="text-lg md:text-xl max-w-xl mb-8 leading-relaxed text-muted-foreground">
            Decinos qué vehículo tenés y qué pieza buscás. Te atendemos por WhatsApp.
          </motion.p>
          <motion.div {...enter(0.4)} className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4">
            <Magnetic>
              <button
                type="button"
                onClick={goToSearch}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold text-lg hover:bg-primary/90 hover:shadow-card-hover active:scale-[0.98] transition-all"
              >
                <Search size={20} />
                Buscar mi repuesto
              </button>
            </Magnetic>
            <WhatsAppMenu>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary/50 text-foreground px-8 py-4 rounded-md font-semibold text-lg hover:border-primary hover:bg-primary/10 active:scale-[0.98] transition-all"
              >
                <MessageCircle size={20} />
                Cotizar por WhatsApp
              </button>
            </WhatsAppMenu>
          </motion.div>
          <motion.a
            {...enter(0.5)}
            href="#categorias"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Explorar categorías
            <ArrowDown size={14} />
          </motion.a>
        </div>
        <motion.div {...enter(0.35)} className="min-w-0">
          <PartsSearch />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
