import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotFound from "../views/notFound/NotFound";
import { renderWithProviders } from "../test/testUtils";

describe("NotFound", () => {
  it("offers a way home and links to the pages visitors most likely wanted", () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Return home" })).toHaveAttribute("href", "/home");
    const shortcuts = screen.getByRole("list", { name: "Popular pages" });
    expect(shortcuts.querySelectorAll("a")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "/experience");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  });
});
