export const CONTACTS = [
  { id: "mauricio", name: "Mauricio", phone: "50661274916" },
  { id: "juan-carlos", name: "Juan Carlos", phone: "50672332316" },
] as const;

/** Saludo inicial de todo mensaje, dirigido al contacto elegido. */
export const greeting = (contactName: string) => `Hola, ${contactName}, de Repuestos El Universo!`;

export const waLink = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
