import React from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { renderWithProviders } from "../test/testUtils";
import { useThemeController } from "../themeController";

afterEach(() => vi.restoreAllMocks());

function RapidThemeToggle() {
  const { toggleMode } = useThemeController();
  return (
    <button
      onClick={() => {
        // A batched round trip can leave the mode unchanged while cleanup is still needed.
        toggleMode();
        toggleMode();
      }}
    >
      Toggle twice
    </button>
  );
}

it("restores transitions even when rapid toggles leave the mode unchanged", () => {
  const frames = new Map();
  let nextId = 0;
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    frames.set(++nextId, callback);
    return nextId;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) =>
    frames.delete(id),
  );
  const { unmount } = renderWithProviders(<RapidThemeToggle />);
  const overrides = () =>
    [...document.head.querySelectorAll("style")].filter(
      (style) =>
        style.textContent ===
        "*,*::before,*::after{transition:none !important}",
    );
  fireEvent.click(screen.getByRole("button", { name: "Toggle twice" }));
  expect(localStorage.getItem("theme")).toBe("dark");
  expect(overrides()).toHaveLength(1);
  for (let frame = 0; frame < 2; frame++) {
    // Snapshot before invoking: callbacks scheduled here belong to the next frame.
    const callbacks = [...frames.values()];
    frames.clear();
    act(() => callbacks.forEach((callback) => callback(0)));
  }
  expect(overrides()).toHaveLength(0);
  fireEvent.click(screen.getByRole("button", { name: "Toggle twice" }));
  unmount();
  expect(overrides()).toHaveLength(0);
  expect(frames.size).toBe(0);
});

it("wipes the new theme out from the toggle when View Transitions are available", async () => {
  const animate = vi.fn();
  const startViewTransition = vi.fn((update) => {
    update();
    return { ready: Promise.resolve() };
  });
  document.startViewTransition = startViewTransition;
  document.documentElement.animate = animate;
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false });
  function Wipe() {
    const { toggleMode, themeMode } = useThemeController();
    return <button onClick={(event) => toggleMode(event.currentTarget)}>{themeMode}</button>;
  }
  renderWithProviders(<Wipe />);
  fireEvent.click(screen.getByRole("button", { name: "dark" }));
  await act(async () => {});
  expect(startViewTransition).toHaveBeenCalledOnce();
  expect(screen.getByRole("button", { name: "light" })).toBeInTheDocument();
  expect(animate).toHaveBeenCalledWith(
    { clipPath: [expect.stringMatching(/^circle\(0 at /), expect.stringMatching(/^circle\(.+px at /)] },
    expect.objectContaining({ pseudoElement: "::view-transition-new(root)" }),
  );
  delete document.startViewTransition;
  delete document.documentElement.animate;
});

it("switches instantly under reduced motion even when View Transitions exist", () => {
  document.startViewTransition = vi.fn();
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true });
  function Wipe() {
    const { toggleMode, themeMode } = useThemeController();
    return <button onClick={(event) => toggleMode(event.currentTarget)}>{themeMode}</button>;
  }
  renderWithProviders(<Wipe />);
  fireEvent.click(screen.getByRole("button", { name: "dark" }));
  expect(document.startViewTransition).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "light" })).toBeInTheDocument();
  delete document.startViewTransition;
});
