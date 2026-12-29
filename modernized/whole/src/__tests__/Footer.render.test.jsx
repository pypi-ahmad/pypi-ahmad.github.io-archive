/**
 * Footer — UI Rendering Tests
 *
 * Verifies the footer names the site owner and offers real exits.
 *
 * Source: src/components/footer/Footer.jsx
 */
import React from "react";
import { screen, within } from "@testing-library/react";
import { afterEach, describe, it, expect } from "vitest";
import Footer from "../components/footer/Footer";
import { renderWithProviders } from "../test/testUtils";
import { socialMediaLinks } from "../portfolio";

const original = { ...socialMediaLinks };
afterEach(() => Object.assign(socialMediaLinks, original));

describe("Footer — UI Rendering", () => {
  it("is the page's contentinfo landmark and names the owner and role", () => {
    renderWithProviders(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Ahmad Mujtaba")).toBeInTheDocument();
    expect(within(footer).getByText("Production AI Engineer")).toBeInTheDocument();
  });

  it("links to Contact, GitHub and LinkedIn", () => {
    renderWithProviders(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Footer" });
    expect(within(nav).getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    expect(within(nav).getByRole("link", { name: "GitHub" })).toHaveAttribute("href", socialMediaLinks.github);
    expect(within(nav).getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", socialMediaLinks.linkedin);
  });

  it("hides an external link whose address is blank", () => {
    socialMediaLinks.linkedin = " ";
    renderWithProviders(<Footer />);
    expect(screen.queryByRole("link", { name: "LinkedIn" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
  });
});
