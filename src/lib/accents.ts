import { AccentColor } from "@/types/kanban";

export const ACCENT_STYLES: Record<
  AccentColor,
  {
    bar: string;
    dot: string;
    badge: string;
    avatar: string;
    ring: string;
  }
> = {
  indigo: {
    bar: "bg-indigo-600 dark:bg-indigo-500",
    dot: "bg-indigo-600 dark:bg-indigo-400",
    badge:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800/70",
    avatar:
      "bg-indigo-600 text-white dark:bg-indigo-500",
    ring: "focus-visible:ring-indigo-500",
  },
  cyan: {
    bar: "bg-cyan-600 dark:bg-cyan-500",
    dot: "bg-cyan-600 dark:bg-cyan-400",
    badge:
      "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/70 dark:text-cyan-300 dark:border-cyan-800/70",
    avatar:
      "bg-cyan-600 text-white dark:bg-cyan-500",
    ring: "focus-visible:ring-cyan-500",
  },
  amber: {
    bar: "bg-amber-500 dark:bg-amber-400",
    dot: "bg-amber-500 dark:bg-amber-400",
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800/70",
    avatar:
      "bg-amber-600 text-white dark:bg-amber-500",
    ring: "focus-visible:ring-amber-500",
  },
  emerald: {
    bar: "bg-emerald-600 dark:bg-emerald-500",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    badge:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/70",
    avatar:
      "bg-emerald-600 text-white dark:bg-emerald-500",
    ring: "focus-visible:ring-emerald-500",
  },
};
