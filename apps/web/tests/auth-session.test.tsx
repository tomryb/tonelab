import { render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuthSession } from "../src/components/auth-session";
import { store } from "../src/store/store";

describe("AuthSession", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the sign-in form without an error for a visitor who is not signed in", async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({ error: { code: "AUTH_REQUIRED" } }, { status: 401 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    render(
      <Provider store={store}>
        <AuthSession />
      </Provider>,
    );

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    await waitFor(() =>
      expect(
        Object.values(store.getState().api.queries).some((q) => q?.status === "rejected"),
      ).toBe(true),
    );

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
