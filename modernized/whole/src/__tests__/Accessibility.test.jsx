import { MetricsStrip } from "../components/ProfessionalWork/ProfessionalWork";
/**
 * Accessibility Tests
 *
 * Two layers:
 *  1. Structural WCAG checks — semantic HTML, ARIA attributes, roles
 *  2. axe-core automated scan - checks enabled rules on isolated components
 *
 * These jsdom checks do not measure rendered contrast or certify WCAG conformance.
 */
import React from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { axe, toHaveNoViolations } from "jest-axe";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import Greeting from "../containers/greeting/Greeting";
import ExperienceCard from "../components/experienceCard/ExperienceCard";
import { renderWithProviders } from "../test/testUtils";

// Extend expect with axe matchers
expect.extend(toHaveNoViolations);

// ────────────────────────────────────────────────────────
// Structural Accessibility Checks
// ────────────────────────────────────────────────────────
describe("Accessibility — Semantic HTML & ARIA", () => {
  it("Header uses a <header> element", () => {
    renderWithProviders(<Header />);
    expect(document.querySelector("header")).toBeInTheDocument();
  });

  it("Theme toggle button has an aria-label", async () => {
    renderWithProviders(<Header />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Toggle navigation menu" }));
    const btn = screen.getByRole("button", { name: /Switch to (light|dark) mode/ });
    expect(btn).toHaveAttribute("aria-label", expect.stringMatching(/^Switch to (light|dark) mode$/));
  });

  it("Navigation links are accessible (rendered as <a> tags)", async () => {
    renderWithProviders(<Header />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Toggle navigation menu" }));
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(7);
  });

  it("Footer is a contentinfo landmark with no emoji standing in for text", () => {
    renderWithProviders(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("Home hero has one descriptive h1", () => {
    renderWithProviders(<Greeting />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toBeInTheDocument();
    expect(h1).toHaveTextContent(
      "Production AI Engineer building healthcare and document AI systems."
    );
  });

  it("Home outcomes render as a list", () => {
    renderWithProviders(<MetricsStrip />);
    const list = document.querySelector("ul.metrics-strip");
    expect(list).toBeInTheDocument();
    const items = list.querySelectorAll("li");
    expect(items.length).toBe(4);
  });

  it("ExperienceCard company link has proper href", () => {
    renderWithProviders(
      <ExperienceCard
        experience={{
          title: "Engineer",
          company: "TestCo",
          companyUrl: "https://example.com",
          logoPath: "logo.svg",
          duration: "2024",
          location: "City",
          descriptions: ["Description"],
          color: "#000",
        }}
       
      />
    );
    const link = screen.getByText("TestCo").closest("a");
    expect(link).toHaveAttribute("href", "https://example.com");
  });
});

// ────────────────────────────────────────────────────────
// axe-core Automated Scans
// ────────────────────────────────────────────────────────
describe("Accessibility — axe-core Scans", () => {
  it("Header has no critical accessibility violations", async () => {
    const { container } = renderWithProviders(<Header />);
    const results = await axe(container, {
      rules: {
        // Disable rules that fire on partials (no full page structure)
        region: { enabled: false },
        "page-has-heading-one": { enabled: false },
        // Disable color contrast since jsdom doesn't compute styles
        "color-contrast": { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });

  it("Footer has no critical accessibility violations", async () => {
    const { container } = renderWithProviders(<Footer />);
    const results = await axe(container, {
      rules: {
        region: { enabled: false },
        "page-has-heading-one": { enabled: false },
        "color-contrast": { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });

  it("Greeting section has no critical accessibility violations", async () => {
    const { container } = renderWithProviders(
      <Greeting />
    );
    const results = await axe(container, {
      rules: {
        region: { enabled: false },
        "color-contrast": { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });
});
