import React from "react";
import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfessionalWork, { MetricsStrip } from "../components/ProfessionalWork/ProfessionalWork";
import PageChrome from "../shell/PageChrome";
import Home from "../views/home/HomeComponent";
import { homeMetrics, featuredProfessionalProjects } from "../data/homePage";
import { renderWithProviders } from "../test/testUtils";

describe("Home professional evidence", () => {
  it("keeps all four metric qualifications visible and links to the right stories", () => {
    renderWithProviders(<MetricsStrip />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    for (const metric of homeMetrics) {
      expect(screen.getByText(metric.value)).toBeInTheDocument();
      expect(screen.getByText(metric.context)).toBeInTheDocument();
      expect(screen.getByRole("link", { name: `${metric.label}: ${metric.value}. Read the project story.` })).toHaveAttribute("href", metric.href);
    }
    expect(screen.getByText(/Reported team and system results/)).toBeInTheDocument();
  });

  it("renders three professional summaries with labelled personal contributions", () => {
    renderWithProviders(<ProfessionalWork />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
    for (const project of featuredProfessionalProjects) {
      const card = within(screen.getByRole("article", { name: project.title }));
      expect(card.getByRole("heading", { name: "My contribution" })).toBeInTheDocument();
      expect(card.getByText(project.company)).toBeInTheDocument();
      expect(card.getByRole("link")).toHaveAttribute("href", `/experience#${project.id}`);
    }
    expect(screen.getByRole("link", { name: "View all professional work" })).toHaveAttribute("href", "/experience");
  });

  it("leads with the results strip and professional evidence before the selected projects", () => {
    const { container } = renderWithProviders(<PageChrome page="home"><Home /></PageChrome>);
    const main = container.querySelector("main");
    expect(Array.from(main.children).slice(0, 4).map(node => node.id || node.className)).toEqual([
      "greeting", "metrics-section text-secondary", "professional-work", "selected-work",
    ]);
    expect(container.querySelectorAll("#greeting .outcome-card")).toHaveLength(0);
    expect(container.querySelectorAll("#selected-work .project-card")).toHaveLength(4);
    expect(container.querySelectorAll("#featured-tools article")).toHaveLength(0);
    expect(screen.getByRole("heading", { name: "Selected projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "/projects");
  });
});
