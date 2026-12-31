import { describe, expect, it } from "vitest";
import { CONTACTS, waLink } from "@/lib/contacts";
import { buildCategoryMessage, buildPartNumberMessage, buildVehicleMessage, checkPartNumber, validateVehicleRequest } from "@/lib/quote";
import { CATEGORIES } from "@/lib/categories";
import { loadVehicleCatalog } from "@/lib/vehicle-catalog";

describe("contactos", () => {
  it.each(CONTACTS)("saluda a $name y sigue con la consulta", (contact) => {
    const messages = [
      buildCategoryMessage("Frenos", contact.name),
      buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Pastillas" }, contact.name),
      buildPartNumberMessage({ partNumber: "04465-0K240" }, contact.name),
    ];
    for (const message of messages) {
      expect(message.startsWith(`Hola, ${contact.name}, de Repuestos El Universo!`)).toBe(true);
      expect(message).not.toContain(contact.phone);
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
    for (const contact of CONTACTS) {
      const message = buildCategoryMessage(category.name, contact.name);
      expect(message).toBe(`Hola, ${contact.name}, de Repuestos El Universo! Quiero cotizar un repuesto de la categoría ${category.name}. ¿Me pueden ayudar?`);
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
    const message = buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Pastillas" }, "Mauricio");
    expect(message).toBe(
      "Hola, Mauricio, de Repuestos El Universo!\nMarca: Toyota\nModelo: Hilux\nAño: 2015\nRepuesto o detalles del repuesto / carro: Pastillas",
    );
  });

  it.each(["abc123", "1hgbh41jXmn109186"])("incluye la identificación opcional %s en el mensaje", (vin) => {
    const message = buildVehicleMessage({ brand: "Toyota", model: "Hilux", year: "2015", part: "Detalles del carro a buscar", vin }, "Juan Carlos");
    expect(message).toContain(`Placa / matrícula, VIN o chasis: ${vin.toUpperCase()}`);
    expect(message).toContain("Repuesto o detalles del repuesto / carro: Detalles del carro a buscar");
  });

  it("rechaza números de parte incompletos", () => {
    expect(checkPartNumber("12")).not.toBeNull();
    expect(checkPartNumber("04465-0K240")).toBeNull();
  });
});
