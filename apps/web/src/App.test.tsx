import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { lessons } from "./data/lessons";

async function goToFinalStep(user: ReturnType<typeof userEvent.setup>) {
  while (screen.queryByRole("button", { name: /next step/i })) {
    await user.click(screen.getByRole("button", { name: /next step/i }));
  }
}

describe("VisualTutorOS lesson navigation", () => {
  it("renders the first lesson by default", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Master Theorem log-factor case" })).toBeInTheDocument();
    expect(screen.getAllByText("T(n) = 2T(n/2) + n log n").length).toBeGreaterThan(0);
    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
  });

  it("supports moving through every step and uses a final-step label", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled();
    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Start with the recurrence" })).toBeInTheDocument();
    expect(screen.getByText("We are identifying the Master Theorem pattern.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Step 2 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Identify a, b, and f(n)" })).toBeInTheDocument();
    expect(screen.getByText("f(n)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Step 3 of 5")).toBeInTheDocument();
    expect(screen.getByText("n^log_2(2)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Step 4 of 5")).toBeInTheDocument();
    expect(screen.getByText("same n, with one extra log factor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Step 5 of 5")).toBeInTheDocument();
    expect(screen.getByText("T(n) = Θ(n log² n)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /lesson complete/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /back/i })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: /back/i }));
    expect(screen.getByText("Step 4 of 5")).toBeInTheDocument();
  });

  it("keeps the teacher support panels visible on the first step", () => {
    render(<App />);

    expect(screen.getByText("Teacher explanation")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Exam trick" })).toBeInTheDocument();
    expect(screen.getByText(/not Case 1/i)).toBeInTheDocument();
    expect(screen.getByText("Understanding check")).toBeInTheDocument();
  });

  it("switches lessons and resets the current step", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Step 2 of 5")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "master-theorem-balanced");

    expect(screen.getByRole("heading", { name: "Master Theorem balanced case" })).toBeInTheDocument();
    expect(screen.getAllByText("T(n) = 2T(n/2) + n").length).toBeGreaterThan(0);
    expect(screen.getByText("Step 1 of 5")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Start with the balanced recurrence" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled();
  });

  it("switches from a longer final step to shorter Big-O lesson without crashing", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    expect(screen.getByText("Step 5 of 5")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "growth-comparison");

    expect(screen.getByRole("heading", { name: "Big-O growth comparison" })).toBeInTheDocument();
    expect(screen.getAllByText("n log n vs n² vs 2ⁿ").length).toBeGreaterThan(0);
    expect(screen.getByText("Step 1 of 4")).toBeInTheDocument();
    expect(screen.getByText("Candidate A")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled();
  });

  it("can navigate every authored lesson to its final step", async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const lesson of lessons) {
      await user.selectOptions(screen.getByLabelText(/choose lesson/i), lesson.id);
      await goToFinalStep(user);
      expect(screen.getByText(`Step ${lesson.steps.length} of ${lesson.steps.length}`)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /lesson complete/i })).toBeDisabled();
    }
  });
});

describe("VisualTutorOS understanding check", () => {
  it("locks the understanding check before the final step", () => {
    render(<App />);

    expect(screen.getByText("Unlocks after the final explanation.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Θ(n log² n)" })).not.toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows the interactive check on the final step", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);

    expect(screen.queryByText("Unlocks after the final explanation.")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).not.toHaveClass("correct-choice");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows concept feedback for an incorrect answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Not quite.");
    expect(screen.getByRole("status")).toHaveTextContent("this ignores the Case 2 rule");
    expect(screen.getByRole("button", { name: "Θ(n log n)" })).toHaveClass("incorrect-choice");
  });

  it("shows correct concept feedback for the right answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log² n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByRole("status")).toHaveTextContent("Case 2 adds one more log factor");
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).toHaveClass("correct-choice");
  });

  it("clears a selected check answer when the learner switches lessons", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log n)" }));
    expect(screen.getByRole("status")).toHaveTextContent("Not quite.");

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "master-theorem-balanced");
    await goToFinalStep(user);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Θ(n log n)" })).not.toHaveClass("correct-choice");
  });
});
