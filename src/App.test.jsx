import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import App from "./App";
import { PROJECTS } from "./data/projects";

const sectionButton = (name) => within(screen.getByRole("navigation")).getByRole("button", { name });

describe("profile", () => {
  test("shows the name as the page heading and links to the social profiles", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Ali Haddi" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/alinumbercrunch");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
  });
});

describe("navigation", () => {
  test("starts on About and shows one section at a time", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(sectionButton("About")).toHaveAttribute("aria-current", "true");

    await user.click(sectionButton("Resume"));

    expect(screen.getByRole("heading", { name: "My Resume" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "About Me" })).not.toBeInTheDocument();
    expect(sectionButton("About")).not.toHaveAttribute("aria-current");
  });

  test("lists every project with its link", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(sectionButton("Projects"));

    const links = within(screen.getByRole("main")).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(PROJECTS.map((project) => project.href));
  });

  test("the music item is an external link and leaves the current section in place", () => {
    render(<App />);

    const music = within(screen.getByRole("navigation")).getByRole("link", { name: "Coding Music" });
    expect(music).toHaveAttribute("href", expect.stringContaining("youtube.com"));
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
  });

  test("links that open a new tab cannot reach back into this page", async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const name of ["About", "Projects", "Blog", "Resume"]) {
      await user.click(sectionButton(name));
      for (const link of screen.getAllByRole("link")) {
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
      }
    }
  });
});

describe("language", () => {
  test("switching to Japanese translates the page, sets <html lang> and disables the active button", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement).toHaveAttribute("lang", "en");
    expect(screen.getByRole("button", { name: "English" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "日本語" }));

    expect(sectionButton("自己紹介")).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "ja");
    expect(screen.getByRole("button", { name: "日本語" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "English" })).toBeEnabled();
  });
});

describe("resume", () => {
  test("renders the markup inside descriptions as elements, not as text", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(sectionButton("Resume"));

    const label = screen.getByText("Stakeholder Management:");
    expect(label.tagName).toBe("STRONG");
    expect(screen.getByRole("main")).not.toHaveTextContent(/<\/?(strong|br|p)\b/);
  });

  test("highlights only the ongoing entry's period", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(sectionButton("Resume"));

    expect(screen.getByText("May 2024-Present")).toHaveClass("text-designColor");
    expect(screen.getByText("Apr 2022-May 2024")).not.toHaveClass("text-designColor");
  });
});
