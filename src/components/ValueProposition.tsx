import { Car, Hash, Camera } from "lucide-react";
import Reveal, { SectionHeading } from "@/components/Reveal";

const values = [
  { icon: Car, title: "Según tu vehículo", desc: "Cotizamos con marca, modelo y año para buscar la pieza que corresponde." },
  { icon: Hash, title: "Por número de parte", desc: "Si ya tenés el código, mandalo y vamos directo al punto." },
  { icon: Camera, title: "¿No sabés el nombre?", desc: "Describí la falla o mandá una foto de la pieza por WhatsApp." },
];

const ValueProposition = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container">
      <SectionHeading eyebrow="Repuestos El Universo" title="Compromiso y calidad" accent="en cada solicitud" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1} className="flex">
            <div className="group w-full surface-inset surface-card border border-border bg-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300">
              <div className="w-12 h-12 nested-control bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ValueProposition;
