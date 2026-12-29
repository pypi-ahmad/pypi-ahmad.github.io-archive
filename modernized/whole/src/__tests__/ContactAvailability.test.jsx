import React from "react";
import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { renderWithProviders } from "../test/testUtils";
import { socialMediaLinks } from "../portfolio";
import Contact from "../views/contact/ContactComponent";
import { buildContactItems } from "../components/socialMedia/ContactLinksList";

// Restore the shared module object after each fixture so blank-channel tests cannot contaminate others.
const original = { ...socialMediaLinks };
afterEach(() => Object.assign(socialMediaLinks, original));

describe("Contact availability", () => {
  it("normalizes whitespace and omits unavailable channels", () => {
    expect(buildContactItems({ gmail: " \t ", github: " https://github.com/example \n" }))
      .toEqual([expect.objectContaining({ key: "github", href: "https://github.com/example" })]);
  });

  it.each(["light", "dark"])("offers a themed way home when all channels are blank: %s", mode => {
    Object.keys(socialMediaLinks).forEach(key => { socialMediaLinks[key] = " \t "; });
    renderWithProviders(<Contact />, { theme: mode });
    expect(screen.getByText("Contact links are currently unavailable.")).toBeVisible();
    expect(screen.getByRole("link", { name: "Return home" })).toHaveAttribute("href", "/home");
    expect(screen.getByRole("link", { name: "Return home" })).toHaveClass("text-accent");
    expect(screen.queryByText("Choose a channel")).not.toBeInTheDocument();
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it("keeps available channels without an unavailable email action", () => {
    socialMediaLinks.gmail = "\n ";
    renderWithProviders(<Contact />);
    expect(screen.getByText("Choose a channel")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub", exact: true })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View GitHub profile" })).toHaveAttribute("href", "https://github.com/pypi-ahmad");
    expect(screen.queryByRole("link", { name: "Email me" })).not.toBeInTheDocument();
  });
});
