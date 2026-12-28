import { BoardState } from "@/types/kanban";

export const INITIAL_BOARD: BoardState = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      accent: "indigo",
      cards: [
        {
          id: "card-1",
          title: "Audit API rate limiting",
          details: "Review current gateway thresholds and document burst behavior for enterprise endpoints.",
          assignee: "Maya Lin",
        },
        {
          id: "card-2",
          title: "Keyboard shortcut map",
          details: "Define accessible keybindings for board navigation and quick card creation.",
          assignee: "Noah Patel",
        },
      ],
    },
    {
      id: "col-todo",
      title: "To Do",
      accent: "cyan",
      cards: [
        {
          id: "card-3",
          title: "Design token contrast pass",
          details: "Verify WCAG AA contrast ratios across all surface and badge pairs in Day and Night modes.",
          assignee: "Sofia Chen",
        },
        {
          id: "card-4",
          title: "Telemetry event schema",
          details: "Standardize payload fields for latency and error-rate dashboards.",
          assignee: "Liam Vance",
        },
        {
          id: "card-5",
          title: "Onboarding checklist copy",
          details: "Write concise microcopy for first-time workspace setup steps.",
          assignee: "Elena Rostova",
        },
      ],
    },
    {
      id: "col-in-progress",
      title: "In Progress",
      accent: "amber",
      cards: [
        {
          id: "card-6",
          title: "Interactive drag-and-drop",
          details: "Implement smooth cross-column sorting with accessible keyboard sensors and overlay preview.",
          assignee: "Liam Vance",
        },
        {
          id: "card-7",
          title: "Release notes automation",
          details: "Generate structured changelog entries from merged pull request titles.",
          assignee: "Maya Lin",
        },
      ],
    },
    {
      id: "col-review",
      title: "In Review",
      accent: "indigo",
      cards: [
        {
          id: "card-8",
          title: "Session timeout banner",
          details: "Display a non-intrusive warning two minutes before idle token expiration.",
          assignee: "Elena Rostova",
        },
        {
          id: "card-9",
          title: "Responsive grid breakpoints",
          details: "Refine column widths and horizontal scroll behavior on tablet viewports.",
          assignee: "Sofia Chen",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      accent: "emerald",
      cards: [
        {
          id: "card-10",
          title: "Core layout architecture",
          details: "Establish App Router structure, typography scale, and theme variables.",
          assignee: "Noah Patel",
        },
        {
          id: "card-11",
          title: "CI pipeline caching",
          details: "Enable dependency caching to reduce build verification time under two minutes.",
          assignee: "Maya Lin",
        },
      ],
    },
  ],
};
