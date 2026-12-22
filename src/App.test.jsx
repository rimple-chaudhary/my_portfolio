import { existsSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { profile } from "./content";

// jsdom implements neither of these.
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  render(<App />);
});

describe("App", () => {
  it("has a single page heading", () => {
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("links only to sections that exist", () => {
    const targets = [...document.querySelectorAll('a[href^="#"]')].map((link) => link.getAttribute("href").slice(1));
    expect(targets.length).toBeGreaterThan(0);
    targets.forEach((id) => expect(document.getElementById(id), `#${id}`).not.toBeNull());
  });

  it("links to a résumé file that is published with the site", () => {
    expect(existsSync(`public${profile.resume}`)).toBe(true);
  });

  it("protects every link that opens a new tab", () => {
    document.querySelectorAll('a[target="_blank"]').forEach((link) =>
      expect(link.rel, link.href).toContain("noopener")
    );
  });
});
