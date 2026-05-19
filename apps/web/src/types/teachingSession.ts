export interface TeachingSession {
  id: string;
  title: string;
  topic: string;
  problem: string;
  stages: Stage[];
  understandingCheck: UnderstandingCheck;
}

export interface Stage {
  id: string;
  title: string;
  keyIdea?: string;
  beats: Beat[];
}

export interface Beat {
  id: string;
  boardActions: BoardAction[];
  tutorCaption: string;
  transcriptLine: TranscriptLine;
  sidebarKeyIdea?: string;
}

export interface TranscriptLine {
  id: string;
  text: string;
}

export interface UnderstandingCheck {
  prompt: string;
  choices: Array<{
    id: "A" | "B" | "C" | "D";
    text: string;
    feedback: string;
  }>;
  correctChoiceId: "A" | "B" | "C" | "D";
}

export type BoardAction =
  | {
      type: "write";
      id: string;
      content: string;
      role?: "equation" | "label" | "result";
    }
  | {
      type: "highlight";
      targetId: string;
    }
  | {
      type: "quiet";
      targetId: string;
    }
  | {
      type: "hide";
      targetId: string;
    }
  | {
      type: "arrow";
      from: string;
      to: string;
      label?: string;
    }
  | {
      type: "group";
      ids: string[];
      label: string;
    };
