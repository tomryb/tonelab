import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { describe, expect, it } from "vitest";
import { Dashboard } from "../src/components/dashboard";
import { store } from "../src/store/store";

describe("Dashboard", () => {
  it("presents the main ToneLab workflows", () => {
    render(
      <Provider store={store}>
        <Dashboard />
      </Provider>,
    );

    expect(screen.getByRole("heading", { name: /witaj ponownie/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /ostatnie pedalboardy/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /dopasowania receptur brzmienia/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /zbuduj recepturę brzmienia/i })).toHaveAttribute(
      "href",
      "/tone-recipes",
    );
  });
});
