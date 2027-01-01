import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal, { SectionHeading } from "@/components/Reveal";

const faqs = [
  {
    q: "¿Cómo cotizo un repuesto?",
    a: "Completá el buscador con tu vehículo y la pieza que necesitás, o escribinos directo por WhatsApp.",
  },
  {
    q: "¿Qué hago si no sé cómo se llama la pieza?",
    a: "Describila con tus palabras y mandanos una foto por WhatsApp.",
  },
  {
    q: "¿Puedo buscar por número de parte?",
    a: "Sí. En el buscador elegí «Por número de parte» y escribilo como aparece en la pieza o el empaque.",
  },
  {
    q: "Mi vehículo no aparece en la lista, ¿qué hago?",
    a: "Usá la opción «Mi vehículo no está en la lista» y escribí la marca y el modelo.",
  },
  {
    q: "¿Tienen repuestos para motos?",
    a: "No, aquí no trabajamos repuestos para motocicletas.",
  },
  {
    q: "¿Cuánto cuesta y hay disponibilidad?",
    a: "Depende de la pieza y del vehículo. Te lo confirmamos por WhatsApp.",
  },
];

const FAQSection = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container">
      <SectionHeading eyebrow="Preguntas frecuentes" title="Dudas comunes," accent="respuestas claras" />
      <Reveal className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.q}
              value={faq.q}
              className="rounded-xl border border-border bg-card px-4 md:px-6 overflow-hidden transition-colors hover:border-primary/40 data-[state=open]:border-primary"
            >
              <AccordionTrigger className="text-left font-semibold text-sm md:text-base text-foreground hover:no-underline py-4 [&[data-state=open]]:text-primary [&>svg]:text-primary">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed pb-4 text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default FAQSection;
