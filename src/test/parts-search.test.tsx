import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import PartsSearch from "@/components/PartsSearch";

vi.mock("@/lib/vehicle-catalog", () => ({
  COMMON_MAKES: ["Toyota"],
  loadVehicleCatalog: () => Promise.resolve({ makes: { Toyota: ["Hilux"] } }),
}));

afterEach(cleanup);

const prepare = async () => {
  render(<MemoryRouter initialEntries={["/?modo=parte"]}><PartsSearch /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText(/Número de parte/), { target: { value: "04465-0K240" } });
  fireEvent.change(screen.getByLabelText("Vehículo (opcional)"), { target: { value: "Toyota Hilux 2015" } });
  fireEvent.click(screen.getByRole("button", { name: "Preparar mi solicitud" }));
  await screen.findByRole("heading", { name: "Tu solicitud está lista" });
};

describe("solicitud preparada", () => {
  it.each(["Mauricio", "Juan Carlos"])("al enviar a %s vuelve al formulario vacío", async (name) => {
    await prepare();
    const link = screen.getByRole("link", { name: `Enviar a ${name}` });
    // Evitar navegar fuera del entorno de pruebas sin omitir el clic de la app.
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    await waitFor(() => expect(screen.getByLabelText(/Número de parte/)).toHaveValue(""));
    expect(screen.getByLabelText("Vehículo (opcional)")).toHaveValue("");
    expect(screen.queryByRole("heading", { name: "Tu solicitud está lista" })).not.toBeInTheDocument();
  });

  it("editar vuelve al formulario conservando los datos", async () => {
    await prepare();
    fireEvent.click(screen.getByRole("button", { name: "Editar o hacer nueva solicitud" }));
    expect(screen.getByLabelText(/Número de parte/)).toHaveValue("04465-0K240");
    expect(screen.getByLabelText("Vehículo (opcional)")).toHaveValue("Toyota Hilux 2015");
  });
});