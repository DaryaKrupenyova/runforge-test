import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("App", () => {
  it("displays runs after loading", async () => {
    render(<App />);

    expect(await screen.findByText("Auth refactor")).toBeInTheDocument();
    expect(screen.getByText("Fix checkout tests")).toBeInTheDocument();
  });

  it("filters runs by status", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText("Auth refactor");

    const runningFilter = screen.getByRole("button", { name: /^running/i });
    await user.click(runningFilter);

    expect(screen.getByText("Auth refactor")).toBeInTheDocument();
    expect(screen.getByText("Optimize image pipeline")).toBeInTheDocument();

    expect(screen.queryByText("Fix checkout tests")).not.toBeInTheDocument();
    expect(screen.queryByText("Build preview")).not.toBeInTheDocument();
    expect(screen.queryByText("Update dependencies")).not.toBeInTheDocument();
  });

  it("ignores case and surrounding spaces in repository searches", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText("Auth refactor");

    await user.type(screen.getByRole("searchbox"), " WEB-PLATFORM ");

    expect(screen.getByText("Auth refactor")).toBeInTheDocument();
    expect(screen.getByText("Build preview")).toBeInTheDocument();
    expect(screen.queryByText("Fix checkout tests")).not.toBeInTheDocument();
  });

  it("opens and closes run details", async () => {
    const user = userEvent.setup();
    render(<App />);

    const run = await screen.findByText("Fix checkout tests");
    await user.click(run);

    const dialog = screen.getByRole("dialog");
    const details = within(dialog);

    expect(dialog).toBeInTheDocument();
    expect(details.getByText("28 tests passed")).toBeInTheDocument();
    expect(
      details.getByText("Fixed two flaky checkout tests.")
    ).toBeInTheDocument();

    await user.click(details.getByRole("button", { name: "Close details" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
