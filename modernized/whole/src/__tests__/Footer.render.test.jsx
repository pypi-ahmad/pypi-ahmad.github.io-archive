/**
 * Footer — UI Rendering Tests
 *
 * Verifies the Footer component renders attribution text and emoji.
 *
 * Source: src/components/footer/Footer.jsx
 */
import React from "react";
import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "../components/footer/Footer";
import { renderWithProviders } from "../test/testUtils";

describe("Footer — UI Rendering", () => {
  it("renders 'Made with ❤️ by Ahmad' text", () => {
    renderWithProviders(<Footer />);
    const footer = screen.getByText(/Made with/);
    expect(footer).toBeInTheDocument();
    expect(screen.getByText(/Ahmad/)).toBeInTheDocument();
  });

  it("renders the heart emoji with proper aria-label", () => {
    renderWithProviders(<Footer />);
    const heartEmoji = screen.getByRole("img", { name: "love" });
    expect(heartEmoji).toBeInTheDocument();
    expect(heartEmoji.textContent).toBe("❤️");
  });

  it("takes its text color from the secondary-text token class", () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText(/Made with/)).toHaveClass("text-secondary");
  });
});
