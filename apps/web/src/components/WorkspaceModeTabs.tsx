import type { WorkspaceMode } from "../types/workspace";

interface WorkspaceModeTabsProps {
  mode: WorkspaceMode;
  onChange: (mode: WorkspaceMode) => void;
}

const workspaceModes: Array<{ id: WorkspaceMode; label: string }> = [
  { id: "lesson", label: "Live lesson" },
  { id: "prototype", label: "Prototype" },
  { id: "ui-kit", label: "UI kit" }
];

export function WorkspaceModeTabs({ mode, onChange }: WorkspaceModeTabsProps) {
  return (
    <nav className="workspace-mode-tabs" aria-label="Workspace views">
      {workspaceModes.map((item) => (
        <button
          className={item.id === mode ? "mode-tab active-mode-tab" : "mode-tab"}
          type="button"
          aria-pressed={item.id === mode}
          key={item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
