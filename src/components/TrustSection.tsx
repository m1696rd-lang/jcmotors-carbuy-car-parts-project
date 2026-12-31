import { ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

const TrustSection = () => (
  <section className="py-16 md:py-20 bg-section">
    <div className="container">
      <Reveal className="max-w-3xl mx-auto text-center">
        <ShieldCheck className="text-primary mx-auto mb-4" size={40} />
        <h2 className="font-display text-3xl md:text-5xl tracking-tight text-foreground mb-4">
          Confirmemos que sea <span className="text-gradient-red">la pieza correcta</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Un mismo modelo puede cambiar según el año y el motor. Compartinos el VIN, el número de parte o una foto, y
          revisá la compatibilidad antes de instalar.
        </p>
      </Reveal>
    </div>
  </section>
);

export default TrustSection;
