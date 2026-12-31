import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import WhatsAppMenu from "@/components/WhatsAppMenu";
import { cn } from "@/lib/utils";

// Vehículos y Financiamiento están escondidos a pedido; sus secciones siguen en src/components.
const navLinks = [
  { label: "Inicio", id: "inicio" },
  { label: "Buscar repuesto", id: "buscador" },
  { label: "Categorías", id: "categorias" },
  { label: "¿Cómo funciona?", id: "proceso" },
  { label: "Aliados", id: "aliados" },
  { label: "Contacto", id: "contacto" },
];

const useActiveSection = () => {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const handler = () => {
      const line = window.innerHeight * 0.4;
      // Última sección visible cuyo inicio ya pasó la línea; "buscador" vive dentro de "inicio".
      const current = navLinks
        .filter((l) => l.id !== "buscador")
        .filter((l) => (document.getElementById(l.id)?.getBoundingClientRect().top ?? Infinity) <= line)
        .pop();
      setActive(current?.id ?? "inicio");
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return active;
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "bg-background/95 backdrop-blur-md border-border" : "bg-transparent border-transparent",
      )}
    >
      <div className="container flex items-center justify-between gap-3 h-20 md:h-24">
        <a href="#inicio" className="shrink-0">
          <Logo className="h-[52px] md:h-16 w-auto" />
        </a>

        <div className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={cn(
                "relative py-1 text-sm font-medium whitespace-nowrap transition-colors hover:text-primary",
                "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:bg-primary after:transition-transform",
                active === link.id ? "text-primary after:scale-x-100" : "text-foreground/80 after:scale-x-0 hover:after:scale-x-100",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsAppMenu align="end">
            <button
              type="button"
              aria-label="Cotizar por WhatsApp"
              className="h-10 min-w-10 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-0 lg:px-4 rounded-md text-sm font-semibold hover:bg-primary/90 active:scale-95 transition-all"
            >
              <MessageCircle size={18} />
              <span className="hidden lg:inline">Cotizar</span>
            </button>
          </WhatsAppMenu>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border overflow-hidden"
          >
            <div className="container py-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-3 font-medium transition-colors hover:text-primary",
                    active === link.id ? "text-primary" : "text-foreground/80",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
