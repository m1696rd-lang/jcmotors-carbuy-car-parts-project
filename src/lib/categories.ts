import { Car, Cog, Disc3, Filter, Settings2, Snowflake, Waypoints, Zap } from "lucide-react";

export const CATEGORIES = [
  { id: "motor", name: "Motor", desc: "Empaques, bandas, pistones y más.", icon: Cog },
  { id: "frenos", name: "Frenos", desc: "Pastillas, discos, fibras y bombas.", icon: Disc3 },
  { id: "suspension", name: "Suspensión y dirección", desc: "Amortiguadores, rótulas y terminales.", icon: Waypoints },
  { id: "electrico", name: "Eléctrico e iluminación", desc: "Alternadores, arrancadores, sensores y luces.", icon: Zap },
  { id: "transmision", name: "Transmisión y clutch", desc: "Clutch, ejes, puntas y soportes.", icon: Settings2 },
  { id: "enfriamiento", name: "Enfriamiento y A/C", desc: "Radiadores, ventiladores y compresores.", icon: Snowflake },
  { id: "carroceria", name: "Carrocería", desc: "Parachoques, espejos, focos y latas.", icon: Car },
  { id: "filtros", name: "Filtros y lubricación", desc: "Filtros de aceite, aire y combustible.", icon: Filter },
];
