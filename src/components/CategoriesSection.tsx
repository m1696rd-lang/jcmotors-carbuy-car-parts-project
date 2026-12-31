import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Reveal, { SectionHeading } from "@/components/Reveal";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

const CategoriesSection = () => {
  const [params, setParams] = useSearchParams();
  const selected = params.get("categoria");

  const choose = (id: string) => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.set("categoria", id);
        next.delete("modo");
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
    document.getElementById("buscador")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categorias" className="py-20 md:py-28 bg-background">
      <div className="container">
        <SectionHeading
          eyebrow="Categorías"
          title="¿Qué parte del carro"
          accent="necesita atención?"
          text="Elegí una categoría y completá tu solicitud."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((c, i) => {
            const active = selected === c.id;
            return (
              <Reveal key={c.id} delay={(i % 4) * 0.08} className="flex">
                <button
                  type="button"
                  onClick={() => choose(c.id)}
                  aria-pressed={active}
                  className={cn(
                    "group relative flex w-full flex-col items-start rounded-xl border bg-card p-5 md:p-6 text-left transition-all duration-300",
                    "hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover active:translate-y-0 active:scale-[0.99]",
                    active ? "border-primary ring-1 ring-primary" : "border-border",
                  )}
                >
                  {active && <Check size={18} className="absolute right-3 top-3 text-primary" />}
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary transition-colors">
                    <c.icon size={24} className="text-primary group-hover:text-primary-foreground group-hover:rotate-12 transition-all duration-300" />
                  </span>
                  <h3 className="font-bold text-foreground mb-1">{c.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{c.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Cotizar
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
