import React, { StrictMode } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Link, MemoryRouter } from "../lib/router";
import RouteNavigation from "../components/RouteNavigation";

describe("Route navigation", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => { delete HTMLElement.prototype.scrollIntoView; });

  it.each(["projects", "experience"])("focuses a %s case-study heading on direct entry", async route => {
    const scroll = vi.fn();
    HTMLElement.prototype.scrollIntoView = scroll;
    render(<StrictMode><MemoryRouter initialEntries={[`/${route}#study`]}>
      <RouteNavigation />
      <main><h2 id="study" tabIndex={-1} data-case-study-heading>Study</h2><details data-case-study-for="study"><summary>Read case study</summary>Details</details></main>
    </MemoryRouter></StrictMode>);
    await waitFor(() => expect(screen.getByRole("heading")).toHaveFocus());
    expect(screen.getByText("Read case study").closest("details").open).toBe(true);
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("leaves unknown case-study fragments alone", () => {
    render(<MemoryRouter initialEntries={["/projects#unknown"]}>
      <RouteNavigation /><main>Projects</main>
    </MemoryRouter>);
    expect(screen.getByRole("main")).not.toHaveFocus();
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("opens and focuses a case study reached by an in-page link", async () => {
    const scroll = vi.fn();
    HTMLElement.prototype.scrollIntoView = scroll;
    render(<MemoryRouter initialEntries={["/projects"]}>
      <Link to="/projects#study">Jump</Link>
      <RouteNavigation />
      <main><h2 id="study" tabIndex={-1} data-case-study-heading>Study</h2><details data-case-study-for="study"><summary>Read case study</summary>Details</details></main>
    </MemoryRouter>);
    expect(screen.getByText("Read case study").closest("details").open).toBe(false);
    await userEvent.click(screen.getByText("Jump"));
    await waitFor(() => expect(screen.getByRole("heading")).toHaveFocus());
    expect(screen.getByText("Read case study").closest("details").open).toBe(true);
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
  });
  it("leaves ordinary pages and fragments alone", () => {
    render(<MemoryRouter initialEntries={["/skills#anchor"]}>
      <RouteNavigation /><main>Skills</main>
    </MemoryRouter>);
    expect(screen.getByRole("main")).not.toHaveFocus();
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
  it("puts the saved scroll position back after Back or Forward, and only then", () => {
    const navigation = vi.spyOn(performance, "getEntriesByType");
    sessionStorage.setItem(`scroll:${window.location.pathname}${window.location.search}`, "840");
    const mount = () => render(<MemoryRouter initialEntries={["/"]}><RouteNavigation /><main>Home</main></MemoryRouter>);
    navigation.mockReturnValue([{ type: "navigate" }]);
    mount().unmount();
    expect(window.scrollTo).not.toHaveBeenCalled();
    navigation.mockReturnValue([{ type: "back_forward" }]);
    mount();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 840, behavior: "instant" });
    navigation.mockRestore();
    sessionStorage.clear();
  });
});
