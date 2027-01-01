import { Car, MessageSquareText, Send, MessageCircle } from "lucide-react";
import Reveal, { SectionHeading } from "@/components/Reveal";

const steps = [
  { icon: Car, num: "01", title: "Identificá tu vehículo", desc: "Marca, modelo y año. Si tenés el VIN, mejor." },
  { icon: MessageSquareText, num: "02", title: "Describí el repuesto", desc: "Con tus palabras o con el número de parte." },
  { icon: Send, num: "03", title: "Enviá la solicitud", desc: "Revisás el mensaje y lo mandás por WhatsApp." },
  { icon: MessageCircle, num: "04", title: "Recibí atención", desc: "Mauricio o Juan Carlos te responden por el mismo chat. Si hace falta una muestra en foto, podés enviarla una vez estés en el chat de WhatsApp." },
];

const HowItWorks = () => (
  <section id="proceso" className="py-20 md:py-28 bg-section">
    <div className="container">
      <SectionHeading eyebrow="Proceso" title="¿Cómo funciona?" accent="Cuatro pasos" />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.num} className="flex">
            <Reveal delay={i * 0.1} className="flex w-full">
              <div className="w-full surface-card border border-border bg-card surface-inset border-t-2 border-t-primary">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 nested-control bg-primary/10 flex items-center justify-center">
                    <step.icon className="text-primary" size={24} />
                  </div>
                  <span className="text-primary font-display text-4xl">{step.num}</span>
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
