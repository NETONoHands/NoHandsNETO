import { fireEvent, render, screen } from "@testing-library/react";
import Slider from "../components/ui/Slider";
import { AccessibilityProvider } from "../components/layout/AccessibilityProvider";

it("carrega apenas as imagens do slide ativo ao navegar", () => {
  const { container } = render(<AccessibilityProvider><Slider /></AccessibilityProvider>);
  expect(container.querySelectorAll("img")).toHaveLength(2);
  expect(screen.getByAltText("Imagem ilustrativa: Gameplay & Live Coding")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Próximo slide" }));
  expect(container.querySelectorAll("img")).toHaveLength(2);
  expect(screen.getByAltText("Imagem ilustrativa: Código sem Limites")).toBeInTheDocument();
  expect(screen.queryByAltText("Imagem ilustrativa: Gameplay & Live Coding")).not.toBeInTheDocument();
});
