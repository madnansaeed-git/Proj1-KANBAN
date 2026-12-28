import { describe, expect, it } from "vitest";
import { INITIAL_BOARD } from "@/data/initialBoard";
import {
  boardReducer,
  findCardLocation,
  getAssigneeAccent,
  getInitials,
} from "@/lib/boardState";

describe("boardReducer", () => {
  it("renames a column and trims whitespace", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "RENAME_COLUMN",
      columnId: "col-backlog",
      title: "  Icebox  ",
    });
    expect(next.columns[0].title).toBe("Icebox");
    expect(next.columns).toHaveLength(5);
  });

  it("ignores blank column rename", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "RENAME_COLUMN",
      columnId: "col-backlog",
      title: "   ",
    });
    expect(next).toBe(INITIAL_BOARD);
  });

  it("adds a card with title, details, and assignee", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "Write API docs",
      details: "Cover auth and rate limits.",
      assignee: "Alex Rivera",
    });
    const todo = next.columns.find((c) => c.id === "col-todo")!;
    expect(todo.cards).toHaveLength(4);
    const added = todo.cards[3];
    expect(added.title).toBe("Write API docs");
    expect(added.details).toBe("Cover auth and rate limits.");
    expect(added.assignee).toBe("Alex Rivera");
  });

  it("ignores adding a card without title or assignee", () => {
    const missingTitle = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "   ",
      details: "Details",
      assignee: "Maya Lin",
    });
    expect(missingTitle).toBe(INITIAL_BOARD);

    const missingAssignee = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "Valid title",
      details: "Details",
      assignee: "  ",
    });
    expect(missingAssignee).toBe(INITIAL_BOARD);
  });

  it("deletes a card from a column", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "DELETE_CARD",
      columnId: "col-backlog",
      cardId: "card-1",
    });
    expect(next.columns[0].cards).toHaveLength(1);
    expect(next.columns[0].cards[0].id).toBe("card-2");
  });

  it("reorders cards within the same column", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "MOVE_CARD",
      activeId: "card-3",
      overId: "card-5",
    });
    const todoIds = next.columns[1].cards.map((c) => c.id);
    expect(todoIds).toEqual(["card-4", "card-5", "card-3"]);
  });

  it("moves a card across columns onto another card", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "MOVE_CARD",
      activeId: "card-1",
      overId: "card-4",
    });
    expect(next.columns[0].cards.map((c) => c.id)).toEqual(["card-2"]);
    expect(next.columns[1].cards.map((c) => c.id)).toEqual([
      "card-3",
      "card-1",
      "card-4",
      "card-5",
    ]);
  });

  it("moves a card into an empty column", () => {
    let state = boardReducer(INITIAL_BOARD, {
      type: "DELETE_CARD",
      columnId: "col-done",
      cardId: "card-10",
    });
    state = boardReducer(state, {
      type: "DELETE_CARD",
      columnId: "col-done",
      cardId: "card-11",
    });
    expect(state.columns[4].cards).toHaveLength(0);

    const next = boardReducer(state, {
      type: "MOVE_CARD",
      activeId: "card-1",
      overId: "col-done",
    });
    expect(next.columns[0].cards.map((c) => c.id)).toEqual(["card-2"]);
    expect(next.columns[4].cards.map((c) => c.id)).toEqual(["card-1"]);
  });
});

describe("board helpers", () => {
  it("finds card location accurately", () => {
    expect(findCardLocation(INITIAL_BOARD, "card-6")).toEqual({
      columnIndex: 2,
      cardIndex: 0,
    });
    expect(findCardLocation(INITIAL_BOARD, "missing")).toBeNull();
  });

  it("computes initials cleanly", () => {
    expect(getInitials("Maya Lin")).toBe("ML");
    expect(getInitials("Cher")).toBe("CH");
    expect(getInitials("   ")).toBe("?");
  });

  it("returns deterministic accent color for assignee", () => {
    const accent = getAssigneeAccent("Maya Lin");
    expect(["indigo", "cyan", "amber", "emerald"]).toContain(accent);
    expect(getAssigneeAccent("Maya Lin")).toBe(accent);
  });
});
