import { BrakeIcon, Car, ElectricalIcon, EngineIcon, FilterOilIcon, Snowflake, SuspensionIcon, TransmissionIcon } from "@/components/CategoryIcons";

export const CATEGORIES = [
  { id: "motor", name: "Motor", desc: "Empaques, bandas, pistones y más.", icon: EngineIcon },
  { id: "frenos", name: "Frenos", desc: "Pastillas, discos, fibras y bombas.", icon: BrakeIcon },
  { id: "suspension", name: "Suspensión y dirección", desc: "Amortiguadores, rótulas y terminales.", icon: SuspensionIcon },
  { id: "electrico", name: "Eléctrico e iluminación", desc: "Alternadores, arrancadores, sensores y luces.", icon: ElectricalIcon },
  { id: "transmision", name: "Transmisión y clutch", desc: "Clutch, ejes, puntas y soportes.", icon: TransmissionIcon },
  { id: "enfriamiento", name: "Enfriamiento y A/C", desc: "Radiadores, ventiladores y compresores.", icon: Snowflake },
  { id: "carroceria", name: "Carrocería", desc: "Parachoques, espejos, focos y latas.", icon: Car },
  { id: "filtros", name: "Filtros y lubricación", desc: "Filtros de aceite, aire y combustible.", icon: FilterOilIcon },
];
