import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, vi } from "vitest";
import App from "./App";
import { lessons } from "./data/lessons";

afterEach(() => {
  vi.useRealTimers();
});

async function goToFinalStep(user: ReturnType<typeof userEvent.setup>) {
  while (screen.queryByRole("button", { name: /next step/i })) {
    await user.click(screen.getByRole("button", { name: /next step/i }));
  }
}

async function finishCurrentStepBeats(user: ReturnType<typeof userEvent.setup>) {
  const nextBeat = screen.queryByRole("button", { name: /next beat/i });

  if (!nextBeat) {
    return;
  }

  while (!screen.getByRole("button", { name: /next beat/i }).hasAttribute("disabled")) {
    await user.click(screen.getByRole("button", { name: /next beat/i }));
  }
}

async function goToUnlockedCheck(user: ReturnType<typeof userEvent.setup>) {
  await goToFinalStep(user);
  await finishCurrentStepBeats(user);
}

describe("VisualTutorOS lesson navigation", () => {
  it("renders the first lesson by default", () => {
    render(<App />);

    expect(screen.getByLabelText(/choose lesson/i)).toHaveValue("master-theorem-log-factor");
    expect(screen.getAllByText("T(n) = 2T(n/2) + n log n").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Step 1 of 5").length).toBeGreaterThan(0);
  });

  it("supports moving through every step and uses a final-step label", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /back/i })).toBeDisabled();
    expect(screen.getAllByText("Step 1 of 5").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Understand the recurrence").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Start with the given recurrence. Do not choose a theorem case yet.").length).toBeGreaterThan(0);
    expect(screen.queryByText("recursive work")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("recursive work")).toBeInTheDocument();
    expect(screen.queryByText("outside work")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("outside work")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getAllByText("Step 2 of 5").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Identify a, b, and f(n)").length).toBeGreaterThan(0);
    expect(screen.queryByText("Teaching beat")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /next beat/i })).toBeInTheDocument();
    expect(screen.getByLabelText("T(n) = aT(n/b) + f(n)")).toBeInTheDocument();
    expect(screen.queryByLabelText("a = 2")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getAllByText("Step 3 of 5").length).toBeGreaterThan(0);
    expect(screen.queryByLabelText("n^log_2(2)")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("n^log_2(2)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getAllByText("Step 4 of 5").length).toBeGreaterThan(0);
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("same n, with one extra log factor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getAllByText("Step 5 of 5").length).toBeGreaterThan(0);
    expect(screen.queryByText("Understanding check")).not.toBeInTheDocument();
    await finishCurrentStepBeats(user);
    expect(screen.getByText("T(n) = Θ(n log² n)")).toBeInTheDocument();
    expect(screen.getByText(/final understanding check/i)).toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /lesson complete/i })).toBeDisabled();
    expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /back/i })).toBeEnabled();

    await user.click(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /back/i }));
    expect(screen.getAllByText("Step 4 of 5").length).toBeGreaterThan(0);
  });

  it("teaches the approved storyboard in order", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getAllByText("Understand the recurrence").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /next beat/i })).toBeInTheDocument();
    expect(screen.getAllByLabelText("T(n) = 2T(n/2) + n log n").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Start with the given recurrence. Do not choose a theorem case yet.").length).toBeGreaterThan(0);
    expect(screen.queryByText("recursive work")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("T(n) = aT(n/b) + f(n)")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("a = 2")).not.toBeInTheDocument();
    expect(screen.queryByText("Pattern first. Case second.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("recursive work")).toBeInTheDocument();
    expect(screen.queryByText("outside work")).not.toBeInTheDocument();
    expect(screen.getAllByText("First underline the recursive part: 2T(n/2).").length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("outside work")).toBeInTheDocument();
    expect(screen.getAllByText("Now underline the outside work: n log n.").length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByLabelText("T(n) = aT(n/b) + f(n)")).toBeInTheDocument();
    expect(screen.getAllByText("Now we match the recurrence to the template.").length).toBeGreaterThan(0);
    expect(screen.queryByLabelText("a = 2")).not.toBeInTheDocument();
    expect(screen.queryByText("Pattern first. Case second.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("a = 2")).toBeInTheDocument();
    expect(screen.getAllByText("The 2 tells us there are two subproblems, so a = 2.").length).toBeGreaterThan(0);
    expect(screen.queryByLabelText("b = 2")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("b = 2")).toBeInTheDocument();
    expect(screen.getAllByText("The input is cut in half, so b = 2.").length).toBeGreaterThan(0);
    expect(screen.queryByLabelText("f(n) = n log n")).not.toBeInTheDocument();
    expect(screen.queryByText("Pattern first. Case second.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("f(n) = n log n")).toBeInTheDocument();
    expect(screen.getAllByText("The outside work is n log n, so f(n) = n log n.").length).toBeGreaterThan(0);
    expect(screen.queryByText("Pattern first. Case second.")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("a = 2")).toBeInTheDocument();
    expect(screen.getByLabelText("b = 2")).toBeInTheDocument();
    expect(screen.getByLabelText("f(n) = n log n")).toBeInTheDocument();
    expect(screen.getAllByText("Pattern first. Case second.").length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: /next step/i }));
    await finishCurrentStepBeats(user);
    expect(screen.getByLabelText("Critical term: n")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    await finishCurrentStepBeats(user);
    expect(screen.getByText("same n, with one extra log factor")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.queryByText(/final understanding check/i)).not.toBeInTheDocument();
    await finishCurrentStepBeats(user);
    expect(screen.getByText("T(n) = Θ(n log² n)")).toBeInTheDocument();
    expect(screen.getByText(/final understanding check/i)).toBeInTheDocument();
  });

  it("keeps the teacher mark hidden until the summary beat", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.queryAllByText("Pattern first. Case second.")).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.queryAllByText("Pattern first. Case second.")).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getAllByText("Pattern first. Case second.").length).toBeGreaterThan(0);
  });

  it("keeps the teacher support panels visible on the first step", () => {
    render(<App />);

    expect(screen.queryByText("Active explanation")).not.toBeInTheDocument();
    expect(screen.queryByText("Teacher voice")).not.toBeInTheDocument();
    expect(screen.queryByText("Step purpose")).not.toBeInTheDocument();
    expect(screen.getByText("Key idea")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Exam trick" })).toBeInTheDocument();
    expect(screen.getByLabelText("Voice and transcript")).toBeInTheDocument();
    expect(screen.getByLabelText("Ask a follow-up")).toBeInTheDocument();
    expect(screen.queryByText("Understanding check")).not.toBeInTheDocument();
  });

  it("answers hardcoded follow-up questions without leaving the lesson", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("button", { name: "Why compare to n?" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/n is the critical term/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "What does f(n) mean?" }));

    expect(screen.getByRole("button", { name: "What does f(n) mean?" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/work done outside the recursive calls/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Lesson whiteboard")).toBeInTheDocument();
  });

  it("auto-flows through beats until the learner uses beat controls", async () => {
    vi.useFakeTimers();
    render(<App />);

    expect(screen.getByText("Auto flow")).toBeInTheDocument();
    expect(screen.queryByText("recursive work")).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3600);
    });

    expect(screen.getByText("recursive work")).toBeInTheDocument();
    expect(screen.getByText("Auto flow")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3600);
    });

    expect(screen.getByText("outside work")).toBeInTheDocument();
    expect(screen.getByText("Complete")).toBeInTheDocument();
  });

  it("pauses the beat flow when the learner uses beat controls", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText("Auto flow")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getByText("Auto flow")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));

    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(screen.getByLabelText("a = 2")).toBeInTheDocument();
  });

  it("opens the clickable prototype and UI kit views", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Prototype" }));
    expect(screen.getByLabelText("Clickable prototype overview")).toBeInTheDocument();
    expect(screen.getByLabelText("Prototype problem prompt")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start guided lesson" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "View UI kit" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "View UI kit" }));
    expect(screen.getByLabelText("Design system and UI kit")).toBeInTheDocument();
    expect(screen.getByText("Color Tokens")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Live lesson" }));
    expect(screen.getByLabelText("Lesson whiteboard")).toBeInTheDocument();
  });

  it("switches lessons and resets the current step", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /next step/i }));
    expect(screen.getAllByText("Step 2 of 5").length).toBeGreaterThan(0);

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "master-theorem-balanced");

    expect(screen.getByLabelText(/choose lesson/i)).toHaveValue("master-theorem-balanced");
    expect(screen.getAllByText("T(n) = 2T(n/2) + n").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Step 1 of 5").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Start with the balanced recurrence").length).toBeGreaterThan(0);
    expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /back/i })).toBeDisabled();
  });

  it("switches from a longer final step to shorter Big-O lesson without crashing", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    expect(screen.getAllByText("Step 5 of 5").length).toBeGreaterThan(0);

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "growth-comparison");

    expect(screen.getByLabelText(/choose lesson/i)).toHaveValue("growth-comparison");
    expect(screen.getAllByText("n log n vs n² vs 2ⁿ").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Step 1 of 4").length).toBeGreaterThan(0);
    expect(screen.getByLabelText("Slow to fast growth ordering")).toBeInTheDocument();
    expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /back/i })).toBeDisabled();
  });

  it("can navigate every authored lesson to its final step", async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const lesson of lessons) {
      await user.selectOptions(screen.getByLabelText(/choose lesson/i), lesson.id);
      await goToFinalStep(user);
      expect(screen.getAllByText(`Step ${lesson.steps.length} of ${lesson.steps.length}`).length).toBeGreaterThan(0);
      expect(within(screen.getByRole("navigation", { name: /lesson step controls/i })).getByRole("button", { name: /lesson complete/i })).toBeDisabled();
    }
  });
});

describe("VisualTutorOS understanding check", () => {
  it("hides the understanding check before the final step", () => {
    render(<App />);

    expect(screen.queryByText("Locked until the final step.")).not.toBeInTheDocument();
    expect(screen.queryByText("Understanding check")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Θ(n log² n)" })).not.toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows the interactive check on the final step", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToFinalStep(user);
    expect(screen.queryByText(/final understanding check/i)).not.toBeInTheDocument();
    await finishCurrentStepBeats(user);

    expect(screen.queryByText("Locked until the final step.")).not.toBeInTheDocument();
    expect(screen.getByText(/final understanding check/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).not.toHaveClass("correct-choice");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows concept feedback for an incorrect answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToUnlockedCheck(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Not quite.");
    expect(screen.getByRole("status")).toHaveTextContent("stops one log too early");
    expect(screen.getByRole("button", { name: "Θ(n log n)" })).toHaveClass("incorrect-choice");
  });

  it("shows correct concept feedback for the right answer", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToUnlockedCheck(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log² n)" }));

    expect(screen.getByRole("status")).toHaveTextContent("Correct.");
    expect(screen.getByRole("status")).toHaveTextContent("Case 2 adds one more log");
    expect(screen.getByRole("button", { name: "Θ(n log² n)" })).toHaveClass("correct-choice");
  });

  it("shows correct feedback for the correct answer in every lesson", async () => {
    const user = userEvent.setup();
    render(<App />);

    for (const lesson of lessons) {
      const correctChoice = lesson.checkQuestion.choices.find(
        (choice) => choice.id === lesson.checkQuestion.correctChoiceId
      );

      expect(correctChoice).toBeDefined();

      await user.selectOptions(screen.getByLabelText(/choose lesson/i), lesson.id);
      await goToUnlockedCheck(user);
      await user.click(screen.getByRole("button", { name: correctChoice!.text }));

      expect(screen.getByRole("status")).toHaveTextContent("Correct.");
      expect(screen.getByRole("status")).toHaveTextContent(correctChoice!.feedback);
      expect(screen.getByRole("button", { name: correctChoice!.text })).toHaveClass("correct-choice");
    }
  });

  it("clears a selected check answer when the learner switches lessons", async () => {
    const user = userEvent.setup();
    render(<App />);

    await goToUnlockedCheck(user);
    await user.click(screen.getByRole("button", { name: "Θ(n log n)" }));
    expect(screen.getByRole("status")).toHaveTextContent("Not quite.");

    await user.selectOptions(screen.getByLabelText(/choose lesson/i), "master-theorem-balanced");
    await goToUnlockedCheck(user);

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Θ(n log n)" })).not.toHaveClass("correct-choice");
  });
});
