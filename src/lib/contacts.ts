export const CONTACTS = [
  { id: "mauricio", name: "Mauricio", phone: "50661274916", display: "+506 6127 4916" },
  { id: "juan-carlos", name: "Juan Carlos", phone: "50672332316", display: "+506 7233 2316" },
] as const;

export const GENERIC_MESSAGE = "¡Hola! Quiero cotizar un repuesto con Repuestos El Universo.";

export const waLink = (phone: string, message: string = GENERIC_MESSAGE) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
