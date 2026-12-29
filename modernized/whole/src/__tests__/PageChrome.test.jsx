import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PageChrome, { chrome } from "../shell/PageChrome";
import { pages } from "../shell/PageShell";
import { notFoundRoute, routes } from "../routes";
import { renderWithProviders } from "../test/testUtils";

describe("PageChrome", () => {
  it.each(Object.keys(chrome))("frames %s with one banner, one main landmark and one footer", page => {
    renderWithProviders(<PageChrome page={page}><p>body</p></PageChrome>);
    expect(screen.getAllByRole("banner")).toHaveLength(1);
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("id", "main-content");
    expect(within(main).getByText("body")).toBeInTheDocument();
  });

  it("leaves splash bare", () => {
    renderWithProviders(<PageChrome page="splash"><p>body</p></PageChrome>);
    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByRole("main")).toBeNull();
  });

  it("covers every routed page except splash", () => {
    const routed = new Set([...routes, notFoundRoute].map(route => route.page));
    expect([...routed].filter(page => page !== "splash").sort()).toEqual(Object.keys(chrome).sort());
    expect([...routed].every(page => page in pages)).toBe(true);
  });
});
