import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("VisualTutorOS lesson navigation", () => {
  it("supports moving through every lesson step", async () => {
    const user = userEvent.setup();
    render(<App />);

    const backButton = screen.getByRole("button", { name: /back/i });
    const nextButton = screen.getByRole("button", { name: /next step/i });

    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
    expect(backButton).toBeDisabled();
    expect(screen.getByRole("heading", { name: "Start with the recurrence" })).toBeInTheDocument();
    expect(screen.getByText("We are identifying the Master Theorem pattern.")).toBeInTheDocument();

    await user.click(nextButton);

    expect(screen.getByText("Step 2 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Identify a, b, and f(n)" })).toBeInTheDocument();
    expect(screen.getByText("f(n)")).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByText("Step 3 of 5")).toBeInTheDocument();
    expect(screen.getByText("n^log_2(2)")).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByText("Step 4 of 5")).toBeInTheDocument();
    expect(screen.getByText("same n, with one extra log factor")).toBeInTheDocument();

    await user.click(nextButton);
    expect(screen.getByText("Step 5 of 5")).toBeInTheDocument();
    expect(screen.getByText("T(n) = Θ(n log² n)")).toBeInTheDocument();
    expect(nextButton).toBeDisabled();
    expect(backButton).toBeEnabled();

    await user.click(backButton);
    expect(screen.getByText("Step 4 of 5")).toBeInTheDocument();
  });

  it("keeps the teacher support panels visible", () => {
    render(<App />);

    expect(screen.getByText("Teacher explanation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Exam trick" })).toBeInTheDocument();
    expect(screen.getByText(/not Case 1/i)).toBeInTheDocument();
    expect(screen.getByText("Understanding check")).toBeInTheDocument();
  });
});

describe("VisualTutorOS understanding check", () => {
  it("shows no feedback before the learner chooses an answer", () => {
    render(<App />);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).not.toHaveClass("correct-choice");
  });

  it("shows concept feedback for an incorrect answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Θ(n log n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Not quite.");
    expect(screen.getByRole("status")).toHaveTextContent("this ignores the Case 2 rule");
    expect(screen.getByRole("button", { name: "Θ(n log n)" })).toHaveClass("incorrect-choice");
  });

  it("shows correct concept feedback for the right answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Θ(n log² n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByRole("status")).toHaveTextContent("Case 2 adds one more log factor");
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).toHaveClass("correct-choice");
  });
});
