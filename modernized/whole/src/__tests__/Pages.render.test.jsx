/**
 * Page Rendering Smoke Tests
 *
 * Each page component (Home, Experience, Education, Contact, Projects, Skills)
 * is rendered with providers to verify it mounts without crashing and displays
 * its primary heading.
 *
 * Sources: src/pages/home/HomeComponent.jsx, src/pages/experience/Experience.jsx,
 *          src/pages/education/EducationComponent.jsx, src/pages/contact/ContactComponent.jsx,
 *          src/pages/projects/Projects.jsx, src/pages/skills/SkillsPage.jsx
 */
import React from "react";
import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { renderWithProviders } from "../test/testUtils";

import PageChrome from "../shell/PageChrome";
import Home from "../views/home/HomeComponent.jsx";
import Experience from "../views/experience/Experience.jsx";
import Education from "../views/education/EducationComponent.jsx";
import Contact from "../views/contact/ContactComponent.jsx";
import Projects from "../views/projects/Projects.jsx";
import SkillsPage from "../views/skills/SkillsPage.jsx";


describe("Page Rendering Smoke Tests", () => {
  it("Home page renders the AI engineering hero", () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole("heading", {
      level: 1,
      name: "Production AI Engineer building healthcare and document AI systems.",
    })).toBeInTheDocument();
  });

  it("Home page renders the working method", () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole("heading", { level: 2, name: "How I work" })).toBeInTheDocument();
  });

  it("Experience page renders the experience heading", () => {
    renderWithProviders(<Experience />);
    // "Experience" appears in both nav link and h1 — use heading role
    expect(
      screen.getByRole("heading", { level: 1, name: "LLM architectures and event-driven cloud systems." })
    ).toBeInTheDocument();
  });

  it("Experience page renders grouped Deloitte context and outcomes", () => {
    renderWithProviders(<Experience />);
    expect(screen.getAllByRole("heading", { name: "Project context" })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { name: "My contributions" })).toHaveLength(4);
    expect(screen.getAllByRole("heading", { name: "Reported results" })).toHaveLength(4);
  });

  it("Experience page uses the current Deloitte role and scope note", () => {
    renderWithProviders(<Experience />);
    expect(screen.getByText("AI & Data Science Engineer")).toBeInTheDocument();
    expect(screen.getAllByText(/team and system results from internal employer evaluations/i)).toHaveLength(2);
  });

  it("Education page renders the AI engineering education heading", () => {
    renderWithProviders(<Education />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Academic foundations for AI engineering.",
      })
    ).toBeInTheDocument();
  });

  it("Education page renders the credential positioning", () => {
    renderWithProviders(<Education />);
    expect(screen.getByText("Education & credentials")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Professional certifications" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Course certificates" })).toBeInTheDocument();
  });

  it("Contact page renders its contact-first hero", () => {
    renderWithProviders(<Contact />);
    // The contact section title from contact.js data
    expect(screen.getByRole("heading", { level: 1, name: "Discuss a production AI role or project." })).toBeInTheDocument();
  });

  it("Contact page renders the email action", () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute("href", "mailto:ahmad.iiitk@gmail.com");
  });

  it("Contact page omits the channel introduction", () => {
    const { container } = renderWithProviders(<Contact />);

    expect(
      screen.queryByText(
        "Email is best for roles and consulting. LinkedIn and GitHub provide professional context and implementation evidence."
      )
    ).not.toBeInTheDocument();
    expect(container.querySelector(".contact-section-heading p")).not.toBeInTheDocument();
  });

  it("Contact page removes the featured open-source section", () => {
    renderWithProviders(<Contact />);
    expect(screen.queryByText("Featured Open Source")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /LoRA Fine-tune Studio/ })).not.toBeInTheDocument();
  });

  it("Projects page renders 'Projects' heading", () => {
    renderWithProviders(<Projects />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Projects" })
    ).toBeInTheDocument();
  });

  it("Projects page renders the recent-projects section", () => {
    renderWithProviders(<Projects />);
    expect(screen.getByRole("heading", { level: 2, name: "More projects" })).toBeInTheDocument();
  });

  it("Home page renders the top four featured projects", () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole("heading", { level: 2, name: "Selected projects" })).toBeInTheDocument();
    expect(screen.getByText("LoRA Fine-tune Studio")).toBeInTheDocument();
    expect(screen.getByText("Natural Language to SQL Agent")).toBeInTheDocument();
    expect(screen.queryByText("Autonomous Coding Agent Crew")).not.toBeInTheDocument();
  });

  it("Skills page renders the contextual-skills heading", () => {
    renderWithProviders(<SkillsPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Skills, with context." })
    ).toBeInTheDocument();
  });

  it("Every page renders the Footer with attribution", () => {
    // Test with Home page — Footer is a child component
    renderWithProviders(<PageChrome page="home"><Home /></PageChrome>);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("Every page renders the Header with logo", () => {
    renderWithProviders(<PageChrome page="home"><Home /></PageChrome>);
    expect(screen.getByText("ahmad.m()")).toBeInTheDocument();
  });
});
