import "@testing-library/jest-dom/vitest";
import { toHaveNoViolations } from "jest-axe";
import { expect } from "vitest";

expect.extend(toHaveNoViolations);

import { afterEach } from "vitest";
import i18n from "../src/i18n/config";

afterEach(() => {
  localStorage.clear();
  void i18n.changeLanguage("pl");
});

void i18n.changeLanguage("pl");
