import { MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import Reveal, { SectionHeading } from "@/components/Reveal";
import { CONTACTS, waLink } from "@/lib/contacts";
import { buildGenericMessage } from "@/lib/quote";

const ContactSection = () => (
  <section id="contacto" className="py-20 md:py-28 bg-section">
    <div className="container">
      <SectionHeading eyebrow="Contacto" title="Hablá con" accent="Repuestos El Universo" />

      <div className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
        {CONTACTS.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.1}>
            <div className="surface-card border border-border bg-card surface-inset text-center hover:border-primary/40 hover:shadow-card-hover transition-all">
              <h3 className="mb-2 font-display text-3xl tracking-wide text-foreground">{c.name}</h3>
              <a
                href={waLink(c.phone, buildGenericMessage(c.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-4 nested-control font-semibold hover:bg-primary/90 active:scale-[0.98] transition-all"
              >
                <MessageCircle size={18} />
                Escribir a {c.name}
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo className="h-14 w-auto" />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Repuestos El Universo. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </section>
);

export default ContactSection;
