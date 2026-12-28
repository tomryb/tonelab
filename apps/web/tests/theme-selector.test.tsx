import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { axe } from "jest-axe";
import { StrictMode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { ThemeSelector, themeStorageKey } from "../src/components/theme-selector";

describe("ThemeSelector", () => {
  afterEach(() => {
    cleanup();
  });

  it("changes and persists the selected theme", async () => {
    const { container } = render(<ThemeSelector />);

    const select = screen.getByRole("combobox", { name: /motyw aplikacji/i });
    fireEvent.change(select, { target: { value: "light" } });

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(themeStorageKey)).toBe("light");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("keeps a stored preference when the component mounts, including under StrictMode", async () => {
    localStorage.setItem(themeStorageKey, "light");
    document.documentElement.dataset.theme = "light";

    render(
      <StrictMode>
        <ThemeSelector />
      </StrictMode>,
    );

    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: /motyw aplikacji/i })).toHaveValue("light"),
    );
    expect(localStorage.getItem(themeStorageKey)).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("supports the system theme", async () => {
    localStorage.setItem(themeStorageKey, "system");
    render(<ThemeSelector />);

    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: /motyw aplikacji/i })).toHaveValue("system"),
    );
  });
});
