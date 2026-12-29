/**
 * Navigation Flow Tests
 *
 * Each Astro route mounts one PageShell island. These tests render that island
 * for the page a URL maps to (via the route table) and check the page content,
 * the header's current-page state, and the links that lead to every other page.
 * Real cross-page navigation is covered by the browser checks in scripts/.
 *
 * Source: src/routes.js, src/shell/PageShell.jsx, src/components/header/Header.jsx
 */
import React from "react";
import { screen, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import PageShell from "../shell/PageShell";
import { routeFor } from "../routes";
/** Renders the island for the route that serves `path` and waits for its lazy page. */
async function renderAtRoute(path) {
  window.history.replaceState({}, "", path);
  const route = routeFor(path.split(/[?#]/)[0]);
  render(<PageShell page={route.page} />);
  // The loading fallback is also a main landmark; wait for the actual lazy page.
  await screen.findByRole("heading", { level: 1 }, { timeout: 10000 });
}
describe("Navigation — Route Resolution", () => {
  it("resolves /fde with its current navigation item", async () => {
    await renderAtRoute("/fde");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("My path toward forward-deployed AI engineering.");
    await userEvent.setup().click(screen.getByRole("button", { name: "Toggle navigation menu" }));
    expect(screen.getByRole("link", { name: "FDE", exact: true })).toHaveAttribute("aria-current", "page");
  });
  it("'/' renders the Home page (isSplash=false)", async () => {
    await renderAtRoute("/");
    expect(await screen.findByRole("heading", { level: 1, name: "Production AI Engineer building healthcare and document AI systems." })).toBeInTheDocument();
  });

  it("'/home' renders the Home page", async () => {
    await renderAtRoute("/home");
    expect(await screen.findByRole("heading", { level: 1, name: "Production AI Engineer building healthcare and document AI systems." })).toBeInTheDocument();
  });

  it("'/experience' renders the Experience page", async () => {
    await renderAtRoute("/experience");
    expect(await screen.findByRole("heading", { level: 1, name: "LLM architectures and event-driven cloud systems." })).toBeInTheDocument();
  });

  it("'/education' renders the Education page", async () => {
    await renderAtRoute("/education");
    expect(await screen.findByRole("heading", {
      level: 1,
      name: "Academic foundations for AI engineering.",
    })).toBeInTheDocument();
  });

  it("'/contact' renders the Contact page", async () => {
    await renderAtRoute("/contact");
    expect(await screen.findByRole("heading", { level: 1, name: "Discuss a production AI role or project." })).toBeInTheDocument();
  });

  it("'/projects' renders the Projects page", async () => {
    await renderAtRoute("/projects");
    expect(await screen.findByRole("heading", { level: 2, name: "More projects" })).toBeInTheDocument();
  });

  it("'/skills' renders the Skills page", async () => {
    await renderAtRoute("/skills");
    expect(await screen.findByRole("heading", { level: 1, name: "Skills, with context." })).toBeInTheDocument();
  });
});

describe("Navigation — header links", () => {
  async function openMenu(path) {
    const user = userEvent.setup();
    await renderAtRoute(path);
    await user.click(screen.getByRole("button", { name: "Toggle navigation menu" }));
  }
  it.each([
    ["Experience", "/experience"],
    ["Education and certifications", "/education"],
    ["Contact", "/contact"],
    ["Projects", "/projects"],
    ["Skills", "/skills"],
  ])("'%s' links to %s", async (name, href) => {
    await openMenu("/home");
    expect(within(screen.getByRole("banner")).getByRole("link", { name })).toHaveAttribute("href", href);
  });
  it("the logo links to /home", async () => {
    await openMenu("/experience");
    expect(screen.getByText("ahmad.m()").closest("a")).toHaveAttribute("href", "/home");
  });
  it("marks only the current page's link", async () => {
    await openMenu("/experience/");
    const header = within(document.querySelector("header.header"));
    expect(header.getByRole("link", { name: "Experience" })).toHaveAttribute("aria-current", "page");
    expect(header.getByRole("link", { name: "Contact" })).not.toHaveAttribute("aria-current");
  });
});
