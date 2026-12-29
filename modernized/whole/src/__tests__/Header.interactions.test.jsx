import React from "react";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Header from "../components/header/Header";
import { renderWithProviders } from "../test/testUtils";

describe("Navigation disclosure", () => {
  it("gives separate instances their own controls relationship", () => {
    renderWithProviders(
      <>
        <Header />
        <Header />
      </>,
    );
    const triggers = screen.getAllByRole("button", {
      name: "Toggle navigation menu",
    });
    const ids = triggers.map((trigger) =>
      trigger.getAttribute("aria-controls"),
    );
    expect(new Set(ids).size).toBe(2);
    ids.forEach((id) =>
      expect(document.getElementById(id)).toHaveAttribute("hidden"),
    );
  });

  it("opens from the keyboard immediately and restores focus on Escape", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />);
    const trigger = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });
    await user.tab();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: "ahmad.m() home" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toHaveFocus();
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard("{Enter}");
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls"),
    );
    expect(panel).toHaveClass("menu--instant");
    await user.tab();
    expect(screen.getByRole("link", { name: "Contact", exact: true })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("aria-hidden", "true");
    expect(panel).toHaveAttribute("inert");
    panel
      .querySelectorAll("a,button")
      .forEach((node) => expect(node).toHaveAttribute("tabindex", "-1"));
  });

  it("dismisses on an outside click without taking focus away from its target", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Header />
        <button>Outside action</button>
      </>,
    );
    const trigger = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });
    await user.click(trigger);
    const outside = screen.getByRole("button", { name: "Outside action" });
    await user.click(outside);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(outside).toHaveFocus();
  });

  it("closes when keyboard focus leaves and can immediately reopen", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Header />
        <button>Outside action</button>
      </>,
    );
    const trigger = screen.getByRole("button", {
      name: "Toggle navigation menu",
    });
    await user.click(trigger);
    screen.getByRole("link", { name: "GitHub stats", exact: true }).focus();
    await user.tab();
    expect(
      screen.getByRole("button", { name: "Outside action" }),
    ).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(screen.getByRole("link", { name: "Contact" })).toBeVisible();
  });

  describe("on a wide screen", () => {
    const wide = () =>
      vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
        matches: true, media: query, onchange: null,
        addEventListener: vi.fn(), removeEventListener: vi.fn(), addListener: vi.fn(), removeListener: vi.fn(), dispatchEvent: vi.fn(),
      }));

    it("keeps four items in the bar and moves the rest into a More menu", async () => {
      const media = wide();
      try {
        const user = userEvent.setup();
        renderWithProviders(<Header />, { initialEntries: ["/skills"] });
        const bar = within(screen.getByRole("navigation", { name: "Primary" }));
        expect(bar.getByRole("link", { name: "Experience" })).toBeVisible();
        expect(bar.getByRole("link", { name: "Contact" })).toBeVisible();
        const more = bar.getByRole("button", { name: "More" });
        expect(more).toHaveAttribute("aria-expanded", "false");
        expect(bar.queryByRole("link", { name: "GitHub stats" })).not.toBeInTheDocument();
        await user.click(more);
        expect(more).toHaveAttribute("aria-expanded", "true");
        expect(bar.getByRole("link", { name: "GitHub stats" })).toBeVisible();
        expect(bar.getByRole("link", { name: "Education" })).toBeVisible();
        expect(bar.getByRole("link", { name: "Forward-deployed AI" })).toBeVisible();
        expect(bar.queryByRole("link", { name: "Exam prep" })).not.toBeInTheDocument();
        await user.keyboard("{Escape}");
        expect(more).toHaveAttribute("aria-expanded", "false");
        expect(more).toHaveFocus();
      } finally {
        media.mockRestore();
      }
    });

    it("marks More as current on a page it contains", () => {
      const media = wide();
      try {
        renderWithProviders(<Header />, { initialEntries: ["/github"] });
        expect(screen.getByRole("button", { name: "More" })).toHaveAttribute("data-current");
      } finally {
        media.mockRestore();
      }
    });
  });
});
