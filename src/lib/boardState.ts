import { arrayMove } from "@dnd-kit/sortable";
import { AccentColor, BoardState, Card } from "@/types/kanban";

export type BoardAction =
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | { type: "ADD_CARD"; columnId: string; title: string; details: string; assignee: string }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | { type: "MOVE_CARD"; activeId: string; overId: string };

export function findCardLocation(
  state: BoardState,
  cardId: string
): { columnIndex: number; cardIndex: number } | null {
  for (let columnIndex = 0; columnIndex < state.columns.length; columnIndex++) {
    const cardIndex = state.columns[columnIndex].cards.findIndex((c) => c.id === cardId);
    if (cardIndex !== -1) {
      return { columnIndex, cardIndex };
    }
  }
  return null;
}

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "RENAME_COLUMN": {
      const trimmed = action.title.trim();
      if (!trimmed) return state;
      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: trimmed } : col
        ),
      };
    }

    case "ADD_CARD": {
      const title = action.title.trim();
      const details = action.details.trim();
      const assignee = action.assignee.trim();
      if (!title || !assignee) return state;

      const newCard: Card = {
        id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title,
        details,
        assignee,
      };

      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, cards: [...col.cards, newCard] } : col
        ),
      };
    }

    case "DELETE_CARD": {
      return {
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cards: col.cards.filter((c) => c.id !== action.cardId) }
            : col
        ),
      };
    }

    case "MOVE_CARD": {
      const { activeId, overId } = action;
      if (activeId === overId) return state;

      const source = findCardLocation(state, activeId);
      if (!source) return state;

      const targetCard = findCardLocation(state, overId);
      const targetColumnIndex = targetCard
        ? targetCard.columnIndex
        : state.columns.findIndex((col) => col.id === overId);

      if (targetColumnIndex === -1) return state;

      // Reorder within the same column
      if (source.columnIndex === targetColumnIndex) {
        const col = state.columns[source.columnIndex];
        const newIndex = targetCard ? targetCard.cardIndex : col.cards.length - 1;
        if (source.cardIndex === newIndex) return state;
        const reordered = arrayMove(col.cards, source.cardIndex, newIndex);
        return {
          columns: state.columns.map((c, idx) =>
            idx === source.columnIndex ? { ...c, cards: reordered } : c
          ),
        };
      }

      // Move across columns
      const movingCard = state.columns[source.columnIndex].cards[source.cardIndex];
      const nextColumns = state.columns.map((col, idx) => {
        if (idx === source.columnIndex) {
          return {
            ...col,
            cards: col.cards.filter((c) => c.id !== activeId),
          };
        }
        if (idx === targetColumnIndex) {
          const nextCards = [...col.cards];
          const insertAt = targetCard ? targetCard.cardIndex : nextCards.length;
          nextCards.splice(insertAt, 0, movingCard);
          return { ...col, cards: nextCards };
        }
        return col;
      });

      return { columns: nextColumns };
    }
  }
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const AVATAR_PALETTES: AccentColor[] = ["indigo", "cyan", "amber", "emerald"];

export function getAssigneeAccent(name: string): AccentColor {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_PALETTES[hash % AVATAR_PALETTES.length];
}
