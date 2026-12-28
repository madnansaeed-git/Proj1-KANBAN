"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { ACCENT_STYLES } from "@/lib/accents";
import { getAssigneeAccent, getInitials } from "@/lib/boardState";
import { Card } from "@/types/kanban";

interface KanbanCardProps {
  card: Card;
  columnId: string;
  onDelete?: (columnId: string, cardId: string) => void;
  isOverlay?: boolean;
}

export function KanbanCard({
  card,
  columnId,
  onDelete,
  isOverlay = false,
}: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { type: "card", columnId },
    disabled: isOverlay,
  });

  const style = isOverlay
    ? undefined
    : {
        transform: CSS.Transform.toString(transform),
        transition,
      };

  const avatarAccent = ACCENT_STYLES[getAssigneeAccent(card.assignee)];

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`card-${card.id}`}
      className={[
        "group relative rounded-xl border p-3.5 transition-all duration-150 select-none",
        "bg-white border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300",
        "dark:bg-slate-800/90 dark:border-slate-700/80 dark:hover:border-slate-600 dark:hover:bg-slate-800",
        isDragging ? "opacity-35 scale-[0.98]" : "",
        isOverlay
          ? "shadow-xl ring-2 ring-indigo-500/60 rotate-1 cursor-grabbing"
          : "cursor-grab active:cursor-grabbing",
      ].join(" ")}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 min-w-0">
          <GripVertical
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-slate-400 dark:group-hover:text-slate-400 transition-colors"
            aria-hidden="true"
          />
          <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100 break-words">
            {card.title}
          </h3>
        </div>

        {onDelete && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(columnId, card.id);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={`Delete ${card.title}`}
            className="shrink-0 rounded-md p-1 text-slate-400 opacity-70 transition-all hover:bg-rose-50 hover:text-rose-600 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-slate-500 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {card.details && (
        <p className="mt-2 pl-5.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300/90 line-clamp-3 break-words">
          {card.details}
        </p>
      )}

      <div className="mt-3 pl-5.5 flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-700/60">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tracking-tight shadow-xs ${avatarAccent.avatar}`}
            aria-hidden="true"
          >
            {getInitials(card.assignee)}
          </span>
          <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-300">
            {card.assignee}
          </span>
        </div>
      </div>
    </article>
  );
}
