import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("VisualTutorOS lesson navigation", () => {
  it("moves through the Master Theorem lesson steps", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Start with the recurrence" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));

    expect(screen.getByText("Step 2 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Identify a, b, and f(n)" })).toBeInTheDocument();
    expect(screen.getByText("f(n)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /back/i }));

    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
  });
});
