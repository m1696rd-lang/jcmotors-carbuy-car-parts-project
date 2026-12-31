import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactSection from "@/components/ContactSection";

describe("sección de contacto", () => {
  it("muestra a los dos contactos sin publicar sus números", () => {
    render(<ContactSection />);
    expect(screen.getByRole("heading", { name: "Mauricio" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Juan Carlos" })).toBeInTheDocument();
    expect(screen.queryByText(/\+506/)).not.toBeInTheDocument();
    expect(screen.queryByText(/6127|7233/)).not.toBeInTheDocument();
  });
});
