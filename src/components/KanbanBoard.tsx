"use client";

import { useReducer, useState, useEffect } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Moon, Plus, Sun } from "lucide-react";
import { INITIAL_BOARD } from "@/data/initialBoard";
import { boardReducer, findCardLocation } from "@/lib/boardState";
import { Card } from "@/types/kanban";
import { AddCardModal } from "./AddCardModal";
import { KanbanCard } from "./KanbanCard";
import { KanbanColumn } from "./KanbanColumn";

export function KanbanBoard() {
  const [board, dispatch] = useReducer(boardReducer, INITIAL_BOARD);
  const [isDark, setIsDark] = useState(false);
  const [activeCard, setActiveCard] = useState<{
    card: Card;
    columnId: string;
  } | null>(null);
  const [addingToColumnId, setAddingToColumnId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const totalCards = board.columns.reduce((sum, col) => sum + col.cards.length, 0);

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    const loc = findCardLocation(board, id);
    if (!loc) return;
    const col = board.columns[loc.columnIndex];
    setActiveCard({ card: col.cards[loc.cardIndex], columnId: col.id });
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    const activeLoc = findCardLocation(board, activeId);
    const overLoc = findCardLocation(board, overId);
    const overColIndex = overLoc
      ? overLoc.columnIndex
      : board.columns.findIndex((c) => c.id === overId);

    if (activeLoc && overColIndex !== -1 && activeLoc.columnIndex !== overColIndex) {
      dispatch({ type: "MOVE_CARD", activeId, overId });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);
    if (!over) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId !== overId) {
      dispatch({ type: "MOVE_CARD", activeId, overId });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-cyan-600 to-emerald-500 text-white shadow-sm">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="5" height="14" rx="1.5" />
                <rect x="10" y="4" width="4" height="9" rx="1.5" />
                <rect x="16" y="4" width="5" height="16" rx="1.5" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  Meridian
                </h1>
                <span className="hidden sm:inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
                  Product Launch Board
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                5 columns &middot; {totalCards} active {totalCards === 1 ? "card" : "cards"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAddingToColumnId(board.columns[0].id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <Plus className="h-4 w-4" />
              <span>Add Card</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? "Switch to Day mode" : "Switch to Night mode"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Day</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-indigo-600" />
                  <span className="hidden sm:inline">Night</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 sm:px-6 py-6 overflow-x-auto">
        <DndContext
          id="meridian-dnd-context"
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 min-w-[280px]">
            {board.columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                onRename={(columnId, title) =>
                  dispatch({ type: "RENAME_COLUMN", columnId, title })
                }
                onOpenAddCard={(columnId) => setAddingToColumnId(columnId)}
                onDeleteCard={(columnId, cardId) =>
                  dispatch({ type: "DELETE_CARD", columnId, cardId })
                }
              />
            ))}
          </div>

          <DragOverlay>
            {activeCard ? (
              <KanbanCard
                card={activeCard.card}
                columnId={activeCard.columnId}
                isOverlay
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {addingToColumnId && (
        <AddCardModal
          columns={board.columns}
          initialColumnId={addingToColumnId}
          onClose={() => setAddingToColumnId(null)}
          onSubmit={(payload) =>
            dispatch({
              type: "ADD_CARD",
              ...payload,
            })
          }
        />
      )}
    </div>
  );
}
