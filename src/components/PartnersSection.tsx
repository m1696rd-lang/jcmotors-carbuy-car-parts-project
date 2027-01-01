import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { waLink } from "@/lib/contacts";
import { Wrench, Droplets, Shield, Snowflake, MessageCircle, MapPin, ChevronDown, ChevronUp, Instagram, Facebook, Paintbrush } from "lucide-react";

const partners = [
  {
    icon: Wrench,
    name: "JC Motors",
    subtitle: "Mecánica Automotriz",
    contact: "Juan Carlos Carvajal",
    desc: "Nuestro mecánico oficial cuenta con trato transparente y trayectoria destacada en vehículos de alto rendimiento del Gran Turismo, incluyendo su participación en el GT Challenge de Las Américas. Diagnósticos certeros, mantenimiento preventivo y revisiones generales con enfoque técnico de primer nivel.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-juan-de-dios/jcmotors?place=ChIJC8sWrfHjoI8RdrirQSLfyKo",
    whatsapp: waLink(
      "50672332316",
      "¡Hola Juan Carlos! 👨‍🔧 Vengo de parte de Repuestos El Universo. Me gustaría recibir soporte, una revisión mecánica, un arreglo o cotizar un repuesto de un vehículo. ¿Podés ayudarme con eso?",
    ),
  },
  {
    icon: Shield,
    name: "Oficina de Seguros",
    subtitle: "Seguro Voluntario de Automóviles",
    contact: "Kevin Morales – Wilber Hernández (Cod. 110881)",
    desc: "No esperés a último momento para proteger tu inversión. Kevin Morales, asesor de la oficina de seguros del INS de Wilber Hernández, evaluará tus necesidades reales de uso para recomendarte el tipo de seguro más adecuado: cobertura total, daños a terceros y más.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/desamparados/agente-de-seguros-wilber-hernandez?place=ChIJ275dUkrjoI8R_bpB7ark-nQ",
    whatsapp: waLink(
      "50683665357",
      "¡Hola Kevin! 👋 Me refirieron desde Repuestos El Universo. 🚗 Estoy buscando asesoría para asegurar mi vehículo 📑🔒. ¿Me podés ayudar?",
    ),
  },
  {
    icon: Snowflake,
    name: "Air Solutions CR",
    subtitle: "Refrigeración Motriz",
    contact: "Adrián Mora López",
    desc: "Técnico oficial especializado en refrigeración motriz y sistemas de transporte refrigerado comercial. Diagnóstico especializado en fallas del aire acondicionado, reparación y mantenimiento, y soporte técnico para flotas con necesidades de refrigeración comercial.",
    whatsapp: waLink(
      "50671168562",
      "👋 ¡Hola Adrián! Vi tu contacto en Repuestos El Universo y me interesa una consulta sobre el servicio en refrigeración y aire acondicionado. ¿Podés ayudarme con una revisión, cotización, repuesto o reparación?",
    ),
    facebook: "https://www.facebook.com/p/Air-Solutions-28-61556461706678/",
    instagram: "https://www.instagram.com/airsolutions28/",
  },
  {
    icon: Droplets,
    name: "CH Lavacar",
    subtitle: "Limpieza y Cuidado Automotriz",
    contact: "CH Lavacar",
    desc: "Aliado especializado en limpieza y cuidado automotriz. Lavado completo, aspirado, limpieza de vestiduras, pulido de faros y tratamientos de estética automotriz que mantienen tu vehículo limpio, protegido y con presentación impecable.",
    waze: "https://www.waze.com/en/live-map/directions/cr/san-jose/san-jose/ch-lavacar?place=ChIJS7AHFM7joI8RyRTjv3gp7rY",
    whatsapp: waLink(
      "50687359393",
      "Hola 👋 Me recomendaron CH Lavacar 🧼 desde 🚗 Repuestos El Universo. Me gustaría consultar por los servicios de lavado y cuidado del vehículo. ✨",
    ),
    facebook: "https://www.facebook.com/profile.php?id=100083239026930",
    instagram: "https://www.instagram.com/ch.lavacar/",
  },
  {
    icon: Paintbrush,
    name: "Jorge Montero",
    subtitle: "Taller de Pintura",
    contact: "Jorge Montero",
    desc: "Aliado especializado en pintura automotriz. Contactá a Jorge Montero para cotizaciones de pintura, retoques y acabados profesionales para tu vehículo.",
    whatsapp: waLink(
      "50689255136",
      "¡Hola Jorge! 👋 Me refirieron desde Repuestos El Universo. Me gustaría consultar sobre servicios de pintura automotriz.",
    ),
  },
];

const PartnersSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);

  return (
    <section id="aliados" className="py-20 md:py-28 bg-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Ecosistema</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground">
            Aliados comerciales
            <br />
            <span className="text-gradient-red">motrices</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Servicios automotrices de confianza para instalar, revisar y cuidar tu vehículo.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {partners.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="surface-card border border-border bg-card hover:border-primary/30 transition-all overflow-hidden"
            >
              <button
                onClick={() => setExpandedPartner(expandedPartner === item.name ? null : item.name)}
                className="w-full flex items-center justify-between surface-inset text-left"
                aria-expanded={expandedPartner === item.name}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 nested-control bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{item.name}</h3>
                    <p className="text-muted-foreground text-sm">{item.subtitle}</p>
                  </div>
                </div>
                {expandedPartner === item.name ? (
                  <ChevronUp className="text-primary flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-muted-foreground flex-shrink-0" size={20} />
                )}
              </button>

              {expandedPartner === item.name && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="surface-detail-inset pt-0"
                >
                  <p className="text-primary font-medium text-sm mb-2">{item.contact}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.whatsapp && (
                      <a
                        href={item.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 nested-control bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <MessageCircle size={14} />
                        WhatsApp
                      </a>
                    )}
                    {item.waze && (
                      <a
                        href={item.waze}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 nested-control bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <MapPin size={14} />
                        Waze
                      </a>
                    )}
                    {item.facebook && (
                      <a
                        href={item.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 nested-control bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Facebook size={14} />
                        Facebook
                      </a>
                    )}
                    {item.instagram && (
                      <a
                        href={item.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 nested-control bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        <Instagram size={14} />
                        Instagram
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
