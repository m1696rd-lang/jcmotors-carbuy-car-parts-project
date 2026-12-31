import { greeting } from "@/lib/contacts";

export type VehicleRequest = {
  brand: string;
  model: string;
  year: string;
  part: string;
  category?: string;
  engine?: string;
  vin?: string;
};

export type PartNumberRequest = {
  partNumber: string;
  vehicle?: string;
};

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export const validateVehicleRequest = (v: VehicleRequest): FieldErrors<VehicleRequest> => {
  const errors: FieldErrors<VehicleRequest> = {};
  if (!v.brand.trim()) errors.brand = "Elegí o escribí la marca.";
  if (!v.model.trim()) errors.model = "Elegí o escribí el modelo.";
  if (!v.year) errors.year = "Elegí el año.";
  if (!v.part.trim()) errors.part = "Contanos qué repuesto necesitás.";
  return errors;
};

/** Devuelve el problema del número de parte, o null si el formato es aceptable. */
export const checkPartNumber = (raw: string): string | null => {
  const value = raw.trim();
  if (!value) return "Escribí el número de parte.";
  if (!/^[A-Za-z0-9 ./-]+$/.test(value)) return "Usá solo letras, números, espacios, puntos, guiones o /.";
  if (value.replace(/[^A-Za-z0-9]/g, "").length < 4) return "Parece incompleto: faltan caracteres.";
  if (value.length > 40) return "Es demasiado largo para un número de parte.";
  return null;
};

const lines = (rows: (string | false | undefined)[]) => rows.filter(Boolean).join("\n");

/** Une el saludo al contacto elegido con el resto del mensaje. */
export const withGreeting = (contactName: string, body: string) => `${greeting(contactName)}\n${body}`;

export const buildGenericMessage = (contactName: string) =>
  `${greeting(contactName)} Quiero cotizar un repuesto.`;

export const buildCategoryMessage = (category: string, contactName: string) =>
  `${greeting(contactName)} Quiero cotizar un repuesto de la categoría ${category}. ¿Me pueden ayudar?`;

/** Cuerpo del mensaje por vehículo, sin el saludo inicial. */
export const vehicleBody = (v: VehicleRequest) =>
  lines([
    `Marca: ${v.brand.trim()}`,
    `Modelo: ${v.model.trim()}`,
    `Año: ${v.year}`,
    v.engine?.trim() && `Motor: ${v.engine.trim()}`,
    v.vin?.trim() && `Placa / matrícula, VIN o chasis: ${v.vin.trim().toUpperCase()}`,
    v.category && `Categoría: ${v.category}`,
    `Repuesto o detalles del repuesto / carro: ${v.part.trim()}`,
  ]);

export const buildVehicleMessage = (v: VehicleRequest, contactName: string) =>
  withGreeting(contactName, vehicleBody(v));

/** Cuerpo del mensaje por número de parte, sin el saludo inicial. */
export const partBody = (v: PartNumberRequest) =>
  lines([
    `Número de parte: ${v.partNumber.trim().toUpperCase()}`,
    v.vehicle?.trim() && `Vehículo: ${v.vehicle.trim()}`,
  ]);

export const buildPartNumberMessage = (v: PartNumberRequest, contactName: string) =>
  withGreeting(contactName, partBody(v));
