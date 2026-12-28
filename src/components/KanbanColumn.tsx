"use client";

import { useState, useRef, useEffect } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Pencil, Plus } from "lucide-react";
import { ACCENT_STYLES } from "@/lib/accents";
import { Column } from "@/types/kanban";
import { KanbanCard } from "./KanbanCard";

interface KanbanColumnProps {
  column: Column;
  onRename: (columnId: string, title: string) => void;
  onOpenAddCard: (columnId: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
}

export function KanbanColumn({
  column,
  onRename,
  onOpenAddCard,
  onDeleteCard,
}: KanbanColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(column.title);
  const inputRef = useRef<HTMLInputElement>(null);

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: "column", columnId: column.id },
  });

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const commitRename = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== column.title) {
      onRename(column.id, trimmed);
    } else {
      setDraftTitle(column.title);
    }
    setIsEditing(false);
  };

  const accent = ACCENT_STYLES[column.accent];

  return (
    <section
      data-testid={`column-${column.id}`}
      aria-label={column.title}
      className={[
        "flex flex-col rounded-2xl border overflow-hidden transition-colors duration-150",
        "bg-slate-100/80 border-slate-200/80",
        "dark:bg-slate-900/75 dark:border-slate-800",
        isOver
          ? "ring-2 ring-indigo-500/60 bg-indigo-50/40 dark:bg-indigo-950/20"
          : "",
      ].join(" ")}
    >
      <div className={`h-1.5 w-full ${accent.bar}`} />

      <header className="flex items-center justify-between gap-2 px-3.5 py-3 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${accent.dot}`} />
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={commitRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitRename();
                if (e.key === "Escape") {
                  setDraftTitle(column.title);
                  setIsEditing(false);
                }
              }}
              aria-label={`Rename ${column.title} column`}
              maxLength={32}
              className="w-full rounded-md border border-indigo-500 bg-white px-2 py-0.5 text-sm font-semibold text-slate-900 outline-none dark:bg-slate-800 dark:text-slate-100"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraftTitle(column.title);
                setIsEditing(true);
              }}
              title="Click to rename column"
              className="group/title flex items-center gap-1.5 min-w-0 text-left rounded-md px-1 py-0.5 -ml-1 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              <h2 className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                {column.title}
              </h2>
              <Pencil className="h-3 w-3 shrink-0 text-slate-400 opacity-0 group-hover/title:opacity-100 transition-opacity" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums ${accent.badge}`}
          >
            {column.cards.length}
          </span>
          <button
            type="button"
            onClick={() => onOpenAddCard(column.id)}
            aria-label={`Add card to ${column.title}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white hover:text-slate-900 hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div
        ref={setNodeRef}
        className="flex flex-1 flex-col gap-2.5 p-3 min-h-[260px]"
      >
        <SortableContext
          items={column.cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              columnId={column.id}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>

        {column.cards.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300/80 p-4 text-center dark:border-slate-700/80">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
              Drop a card here
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
