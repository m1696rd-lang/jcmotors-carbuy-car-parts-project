import { describe, expect, it } from "vitest";
import { CONTACTS, GENERIC_MESSAGE } from "@/lib/contacts";
import { buildCategoryMessage, buildPartNumberMessage, buildVehicleMessage, checkPartNumber, validateVehicleRequest } from "@/lib/quote";
import { CATEGORIES } from "@/lib/categories";
import { waLink } from "@/lib/contacts";
import { loadVehicleCatalog } from "@/lib/vehicle-catalog";

describe("contactos", () => {
  it("abre los mensajes genéricos, por vehículo y por parte saludando al negocio", () => {
    const messages = [
      GENERIC_MESSAGE,
      buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Pastillas" }),
      buildPartNumberMessage({ partNumber: "04465-0K240" }),
    ];
    for (const message of messages) {
      expect(message.startsWith("¡Hola Repuestos El Universo!")).toBe(true);
    }
  });
  it("primero Mauricio y segundo Juan Carlos, con sus números", () => {
    expect(CONTACTS.map((c) => [c.name, c.phone])).toEqual([
      ["Mauricio", "50661274916"],
      ["Juan Carlos", "50672332316"],
    ]);
  });
});

describe("buscador", () => {
  it.each(CATEGORIES)("cotiza $name directamente con cualquiera de los dos contactos", (category) => {
    const message = buildCategoryMessage(category.name);
    expect(message).toBe(`¡Hola Repuestos El Universo! Quiero cotizar un repuesto de la categoría ${category.name}. ¿Me pueden ayudar?`);
    for (const contact of CONTACTS) {
      const url = new URL(waLink(contact.phone, message));
      expect(url.pathname).toBe(`/${contact.phone}`);
      expect(url.searchParams.get("text")).toBe(message);
    }
  });
  it("el catálogo no incluye marcas de motos y sí carros comunes", async () => {
    const { makes } = await loadVehicleCatalog();
    for (const moto of ["Yamaha", "Kawasaki", "Ducati", "Harley-Davidson", "Bajaj"]) {
      expect(makes).not.toHaveProperty(moto);
    }
    expect(makes.Toyota).toContain("Hilux");
    expect(makes.Honda).not.toContain("CBR 600");
  });

  it("exige marca, modelo, año y repuesto", () => {
    expect(Object.keys(validateVehicleRequest({ brand: "", model: "", year: "", part: " " }))).toEqual([
      "brand",
      "model",
      "year",
      "part",
    ]);
  });

  it("el mensaje de WhatsApp lleva los datos del vehículo y la pieza", () => {
    const message = buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Pastillas" });
    expect(message).toContain("Marca: Toyota\nModelo: Hilux\nAño: 2015\nRepuesto o detalles del repuesto / carro: Pastillas");
  });

  it.each(["abc123", "1hgbh41jXmn109186"])("incluye la identificación opcional %s en el mensaje", (vin) => {
    const message = buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Detalles del carro a buscar", vin });
    expect(message).toContain(`Placa / matrícula, VIN o chasis: ${vin.toUpperCase()}`);
    expect(message).toContain("Repuesto o detalles del repuesto / carro: Detalles del carro a buscar");
  });

  it("rechaza números de parte incompletos", () => {
    expect(checkPartNumber("12")).not.toBeNull();
    expect(checkPartNumber("04465-0K240")).toBeNull();
  });
});
