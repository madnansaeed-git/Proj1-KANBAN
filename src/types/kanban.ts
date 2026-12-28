export type AccentColor = "indigo" | "cyan" | "amber" | "emerald";

export interface Card {
  id: string;
  title: string;
  details: string;
  assignee: string;
}

export interface Column {
  id: string;
  title: string;
  accent: AccentColor;
  cards: Card[];
}

export interface BoardState {
  columns: Column[];
}
