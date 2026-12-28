import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageSelector } from "../src/components/language-selector";
import i18n, { languageStorageKey } from "../src/i18n/config";

describe("LanguageSelector", () => {
  it("changes and persists the interface language", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    await user.selectOptions(screen.getByRole("combobox", { name: "Język aplikacji" }), "en");

    await waitFor(() => {
      expect(i18n.resolvedLanguage).toBe("en");
      expect(localStorage.getItem(languageStorageKey)).toBe("en");
    });
    expect(screen.getByRole("combobox", { name: "Application language" })).toHaveValue("en");
  });
});
