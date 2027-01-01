import { ArrowRight } from "lucide-react";
import Reveal, { SectionHeading } from "@/components/Reveal";
import { CATEGORIES } from "@/lib/categories";
import WhatsAppMenu from "@/components/WhatsAppMenu";
import { buildCategoryMessage } from "@/lib/quote";

const CategoriesSection = () => {
  return (
    <section id="categorias" className="py-20 md:py-28 bg-background">
      <div className="container">
        <SectionHeading
          eyebrow="Categorías"
          title="¿Qué parte del carro"
          accent="necesita atención?"
          text="Elegí una categoría y con quién querés cotizar por WhatsApp: Mauricio o Juan Carlos."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map((c, i) => {
            return (
              <Reveal key={c.id} delay={(i % 4) * 0.08} className="flex">
                <WhatsAppMenu message={(name) => buildCategoryMessage(c.name, name)}>
                <button
                  type="button"
                  className={[
                    "group relative flex w-full flex-col items-start surface-card border bg-card surface-inset text-left transition-all duration-300",
                    "hover:-translate-y-1 hover:border-primary/40 hover:shadow-card-hover active:translate-y-0 active:scale-[0.99]",
                    "border-border",
                  ].join(" ")}
                >
                  <span className="mb-4 flex h-12 w-12 items-center justify-center nested-control bg-primary/10 group-hover:bg-primary transition-colors">
                    <c.icon size={24} className="text-primary group-hover:text-primary-foreground group-hover:rotate-12 transition-all duration-300" />
                  </span>
                  <h3 className="font-bold text-foreground mb-2">{c.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{c.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Cotizar
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                </WhatsAppMenu>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
