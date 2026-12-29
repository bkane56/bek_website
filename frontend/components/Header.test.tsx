import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteMeta } from "@/lib/content";

describe("Header", () => {
  it("exposes navigation links and collapses mobile navigation after selection", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    expect(screen.getByRole("link", { name: siteMeta.displayName })).toHaveAttribute("href", "/#top");
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();

    const menuButton = screen.getByRole("button", { name: /open menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const mobileNav = screen.getByRole("navigation", { name: "Mobile primary" });
    expect(mobileNav).toBeVisible();

    await user.click(within(mobileNav).getByRole("link", { name: "Skills" }));
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("opens and closes mobile navigation from the menu toggle", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    const menuButton = screen.getByRole("button", { name: /open menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile primary" })).not.toBeInTheDocument();

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Mobile primary" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: /close menu/i }));

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: /open menu/i })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Mobile primary" })).not.toBeInTheDocument();
  });

  it("closes mobile navigation when the site name is selected", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    const menuButton = screen.getByRole("button", { name: /open menu/i });
    await user.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile primary" })).toBeVisible();

    await user.click(screen.getByRole("link", { name: siteMeta.displayName }));

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile primary" })).not.toBeInTheDocument();
  });

  it("closes mobile navigation when the mobile Resume button is selected", async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>,
    );

    const menuButton = screen.getByRole("button", { name: /open menu/i });
    await user.click(menuButton);

    const mobileNav = screen.getByRole("navigation", { name: "Mobile primary" });
    expect(mobileNav).toBeVisible();
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    const mobileResumeButton = within(mobileNav).getAllByRole("link", { name: "Resume" }).at(-1);
    expect(mobileResumeButton).toBeTruthy();
    await user.click(mobileResumeButton!);

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile primary" })).not.toBeInTheDocument();
  });
});
