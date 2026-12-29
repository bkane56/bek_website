import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SectionLink } from "@/components/SectionLink";

const usePathnameMock = vi.hoisted(() => vi.fn(() => "/"));

vi.mock("next/navigation", () => ({
  usePathname: usePathnameMock,
}));

describe("SectionLink", () => {
  const originalHref = window.location.href;
  const originalScrollIntoView = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    "scrollIntoView",
  );
  let pushStateSpy: ReturnType<typeof vi.spyOn<History, "pushState">>;
  let scrollIntoViewMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    usePathnameMock.mockReturnValue("/");
    pushStateSpy = vi.spyOn(window.history, "pushState");
    scrollIntoViewMock = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      writable: true,
      value: scrollIntoViewMock,
    });
  });

  afterEach(() => {
    pushStateSpy.mockRestore();
    usePathnameMock.mockReset();
    usePathnameMock.mockReturnValue("/");
    window.history.replaceState(null, "", originalHref);

    if (originalScrollIntoView) {
      Object.defineProperty(HTMLElement.prototype, "scrollIntoView", originalScrollIntoView);
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });

  it("renders a standard navigation link when the href is not a section hash", () => {
    render(
      <SectionLink href="/resume" className="nav-link">
        Resume page
      </SectionLink>,
    );

    const link = screen.getByRole("link", { name: "Resume page" });
    expect(link).toHaveAttribute("href", "/resume");
    expect(link).toHaveClass("nav-link");
  });

  it("invokes onNavigate when a standard link is selected", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(
      <SectionLink href="/resume" onNavigate={onNavigate}>
        Resume page
      </SectionLink>,
    );

    const link = screen.getByRole("link", { name: "Resume page" });
    link.addEventListener("click", (event) => event.preventDefault());
    await user.click(link);

    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it("scrolls to the target and updates history for a section link on the home route", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(
      <>
        <div id="skills">Skills section</div>
        <SectionLink href="/#skills" onNavigate={onNavigate}>
          Skills
        </SectionLink>
      </>,
    );

    expect(document.getElementById("skills")).not.toBeNull();

    await user.click(screen.getByRole("link", { name: "Skills" }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(scrollIntoViewMock).toHaveBeenCalledTimes(1);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: "smooth" });
    expect(pushStateSpy).toHaveBeenCalledWith(null, "", "/#skills");
  });

  it("does not scroll when the section target is missing", async () => {
    const user = userEvent.setup();

    render(<SectionLink href="/#missing-section">Missing section</SectionLink>);

    await user.click(screen.getByRole("link", { name: "Missing section" }));

    expect(scrollIntoViewMock).not.toHaveBeenCalled();
    expect(pushStateSpy).not.toHaveBeenCalled();
  });

  it("preserves normal navigation when the current route is not home", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    usePathnameMock.mockReturnValue("/resume");

    render(
      <>
        <div id="skills">Skills section</div>
        <SectionLink href="/#skills" onNavigate={onNavigate}>
          Skills
        </SectionLink>
      </>,
    );

    expect(document.getElementById("skills")).not.toBeNull();

    const link = screen.getByRole("link", { name: "Skills" });
    let defaultPrevented = true;
    document.addEventListener(
      "click",
      (event) => {
        defaultPrevented = event.defaultPrevented;
      },
      { once: true },
    );

    await user.click(link);

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(scrollIntoViewMock).not.toHaveBeenCalled();
    expect(pushStateSpy).not.toHaveBeenCalled();
    expect(defaultPrevented).toBe(false);
  });
});
