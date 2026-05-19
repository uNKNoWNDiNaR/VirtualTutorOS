import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { CUSTOM_PROBLEM_PLACEHOLDER, SAMPLE_PROBLEM } from "./data/masterTheoremTeachingSession";

async function startSampleLesson(user: ReturnType<typeof userEvent.setup>) {
  render(<App />);
  await user.click(screen.getByRole("button", { name: /start lesson/i }));
}

async function goToFinalBeat(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "5" }));
  await user.click(screen.getByRole("button", { name: /next beat/i }));
  await user.click(screen.getByRole("button", { name: /next beat/i }));
}

describe("VisualTutorOS first vertical slice", () => {
  it("renders the Ask page with the sample problem", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /ask for a visual lesson/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/problem/i)).toHaveValue(SAMPLE_PROBLEM);
    expect(screen.getByRole("button", { name: /start lesson/i })).toBeInTheDocument();
  });

  it("opens the Workspace after submitting the sample problem", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    expect(screen.getByRole("heading", { name: /master theorem log-factor case/i })).toBeInTheDocument();
    expect(screen.getByLabelText("Blackboard")).toBeInTheDocument();
    expect(screen.getByText("Stage 1 of 5 - Beat 1 of 2")).toBeInTheDocument();
    expect(screen.getByText("First, read the recurrence. Do not choose a case yet.")).toBeInTheDocument();
  });

  it("shows the custom-problem placeholder without opening a session", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.clear(screen.getByLabelText(/problem/i));
    await user.type(screen.getByLabelText(/problem/i), "Solve x^2 + 1 = 0");
    await user.click(screen.getByRole("button", { name: /start lesson/i }));

    expect(screen.getByRole("status")).toHaveTextContent(CUSTOM_PROBLEM_PLACEHOLDER);
    expect(screen.queryByLabelText("Blackboard")).not.toBeInTheDocument();
  });

  it("starts the blackboard at Stage 1 Beat 1 without exposing future reasoning", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    const board = screen.getByLabelText("Blackboard");
    expect(within(board).getAllByText(SAMPLE_PROBLEM).length).toBeGreaterThan(0);
    expect(screen.queryByText("recursive work")).not.toBeInTheDocument();
    expect(screen.queryByText("outside work")).not.toBeInTheDocument();
    expect(screen.queryByText("T(n) = Θ(n log² n)")).not.toBeInTheDocument();
  });

  it("advances beats and updates board content", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    await user.click(screen.getByRole("button", { name: /next beat/i }));

    expect(screen.getByText("recursive work")).toBeInTheDocument();
    expect(screen.getByText("outside work")).toBeInTheDocument();
    expect(screen.getByText("Every Master Theorem problem has recursive work and outside work.")).toBeInTheDocument();
  });

  it("shows transcript lines progressively in order", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    const transcript = screen.getByLabelText("Transcript");
    expect(within(transcript).getByText(/We start by reading the recurrence as written/i)).toBeInTheDocument();
    expect(within(transcript).queryByText(/The recursive work is 2T\(n\/2\)/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));

    expect(within(transcript).getByText(/We start by reading the recurrence as written/i)).toBeInTheDocument();
    expect(within(transcript).getByText(/The recursive work is 2T\(n\/2\)/i)).toBeInTheDocument();
  });

  it("derives transcript from the current position when moving backward", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    const transcript = screen.getByLabelText("Transcript");
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(within(transcript).getByText(/The recursive work is 2T\(n\/2\)/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /previous beat/i }));

    expect(within(transcript).getByText(/We start by reading the recurrence as written/i)).toBeInTheDocument();
    expect(within(transcript).queryByText(/The recursive work is 2T\(n\/2\)/i)).not.toBeInTheDocument();
  });

  it("has deterministic transcript behavior when jumping stages", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    const transcript = screen.getByLabelText("Transcript");
    await user.click(screen.getByRole("button", { name: "3" }));

    expect(within(transcript).getByText(/The recurrence maps to a = 2, b = 2/i)).toBeInTheDocument();
    expect(within(transcript).getByText(/To choose a case, we compare f\(n\) against/i)).toBeInTheDocument();
    expect(within(transcript).queryByText(/Using a = 2 and b = 2 gives/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "2" }));

    expect(within(transcript).getByText(/The template is T\(n\) = aT\(n\/b\) \+ f\(n\)/i)).toBeInTheDocument();
    expect(within(transcript).queryByText(/The coefficient before T is 2/i)).not.toBeInTheDocument();
  });

  it("keeps the final answer and final check hidden before the final explanatory beat", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    expect(screen.queryByText("T(n) = Θ(n log² n)")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Understanding check locked")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Θ\(n log² n\)/i })).not.toBeInTheDocument();
  });

  it("starts each selected stage at its first beat", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    await user.click(screen.getByRole("button", { name: "3" }));

    expect(screen.getByText("Stage 3 of 5 - Beat 1 of 3")).toBeInTheDocument();
    expect(screen.getByLabelText("n^log_b(a)")).toBeInTheDocument();
    expect(screen.queryByLabelText("n^log_2(2)")).not.toBeInTheDocument();
  });

  it("reveals the documented storyboard moments in order", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("recursive work")).toBeInTheDocument();
    expect(screen.getByText("outside work")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "2" }));
    expect(screen.getByText("T(n) = aT(n/b) + f(n)")).toBeInTheDocument();
    expect(screen.queryByText("a = 2")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("a = 2")).toBeInTheDocument();
    expect(screen.getByText("two recursive calls")).toBeInTheDocument();
    expect(screen.queryByText("b = 2")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("b = 2")).toBeInTheDocument();
    expect(screen.getByText("divide input by 2")).toBeInTheDocument();
    expect(screen.queryByText("f(n) = n log n")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("f(n) = n log n")).toBeInTheDocument();
    expect(screen.getByText("outside work becomes f(n)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "3" }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("n^log_2(2) = n")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "4" }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByText("n log n = n * log n")).toBeInTheDocument();

    await goToFinalBeat(user);
    expect(screen.getByText("T(n) = Θ(n log² n)")).toBeInTheDocument();
  });

  it("unlocks the final understanding check only after Stage 5 Beat 5.3", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    await user.click(screen.getByRole("button", { name: "5" }));
    expect(screen.getByLabelText("Understanding check locked")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Θ\(n log² n\)/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("Understanding check locked")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /next beat/i }));
    expect(screen.getByLabelText("Understanding check")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /C\. Θ\(n log² n\)/i })).toBeInTheDocument();
  });

  it("shows answer-specific feedback for incorrect and correct final-check choices", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);
    await goToFinalBeat(user);

    await user.click(screen.getByRole("button", { name: /B\. Θ\(n log n\)/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/stops one log too early/i);

    await user.click(screen.getByRole("button", { name: /C\. Θ\(n log² n\)/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/Correct/i);
    expect(screen.getByRole("status")).toHaveTextContent(/Case 2 adds one more log/i);
    expect(screen.getByRole("status")).not.toHaveTextContent(/Correct\. Correct/i);
  });

  it("keeps the follow-up input passive in Slice 1", async () => {
    const user = userEvent.setup();
    await startSampleLesson(user);

    const followUpRegion = screen.getByLabelText("Follow-up input");
    const followUpInput = within(followUpRegion).getByDisplayValue("Follow-up questions are coming later.");
    const transcript = screen.getByLabelText("Transcript");

    expect(followUpInput).toBeDisabled();
    expect(within(transcript).getAllByRole("listitem")).toHaveLength(1);

    await user.click(followUpInput);

    expect(screen.getByRole("heading", { name: /master theorem log-factor case/i })).toBeInTheDocument();
    expect(screen.getByText("Stage 1 of 5 - Beat 1 of 2")).toBeInTheDocument();
    expect(within(transcript).getAllByRole("listitem")).toHaveLength(1);
    expect(screen.queryByRole("status", { name: /follow-up/i })).not.toBeInTheDocument();
  });
});
