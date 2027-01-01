import { MessageCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CONTACTS, waLink } from "@/lib/contacts";
import { buildGenericMessage } from "@/lib/quote";

const FinalCTA = () => (
  <section className="relative py-20 md:py-28 overflow-hidden">
    <div
      className="absolute inset-0"
      style={{ background: "linear-gradient(135deg, hsl(359 98% 42%) 0%, hsl(359 98% 52%) 50%, hsl(0 80% 35%) 100%)" }}
    />
    <div className="container relative z-10 text-center">
      <Reveal>
        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl tracking-tight text-primary-foreground mb-4">
          ¿No encontrás la pieza?
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-xl mx-auto">
          Escribinos y contanos qué necesitás.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {CONTACTS.map((c) => (
            <a
              key={c.id}
              href={waLink(c.phone, buildGenericMessage(c.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-4 bg-foreground text-background px-8 py-4 rounded-md font-semibold text-lg hover:bg-foreground/90 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <MessageCircle size={22} />
              WhatsApp {c.name}
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default FinalCTA;
