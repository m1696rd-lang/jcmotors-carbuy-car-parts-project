export type VehicleCatalog = {
  version: string;
  makes: Record<string, string[]>;
};

/** Marcas que se muestran primero en el selector. */
export const COMMON_MAKES = [
  "Toyota",
  "Hyundai",
  "Nissan",
  "Kia",
  "Mitsubishi",
  "Suzuki",
  "Honda",
  "Isuzu",
  "Mazda",
  "Chevrolet",
  "Ford",
  "Volkswagen",
  "Daihatsu",
];

/** Se carga aparte para no pesar en la primera vista. */
export const loadVehicleCatalog = async (): Promise<VehicleCatalog> =>
  (await import("@/data/vehicle-catalog.json")).default as unknown as VehicleCatalog;
