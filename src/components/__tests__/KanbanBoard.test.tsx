import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KanbanBoard } from "@/components/KanbanBoard";

describe("KanbanBoard", () => {
  it("renders Meridian header, 5 fixed columns, and initial dummy cards", () => {
    render(<KanbanBoard />);

    expect(screen.getByRole("heading", { name: "Meridian" })).toBeInTheDocument();
    expect(screen.getByText(/5 columns/i)).toBeInTheDocument();
    expect(screen.getByText(/11 active cards/i)).toBeInTheDocument();

    expect(screen.getByTestId("column-col-backlog")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-todo")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-in-progress")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-review")).toBeInTheDocument();
    expect(screen.getByTestId("column-col-done")).toBeInTheDocument();

    expect(screen.getByText("Audit API rate limiting")).toBeInTheDocument();
    expect(screen.getAllByText("Maya Lin").length).toBeGreaterThan(0);
  });

  it("allows renaming a column inline", () => {
    render(<KanbanBoard />);

    fireEvent.click(screen.getByRole("button", { name: "Backlog" }));
    const input = screen.getByLabelText("Rename Backlog column");
    fireEvent.change(input, { target: { value: "Triage" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(screen.getByRole("heading", { name: "Triage" })).toBeInTheDocument();
  });

  it("adds a new card with title, details, and person responsible", () => {
    render(<KanbanBoard />);

    fireEvent.click(screen.getByRole("button", { name: "Add card to To Do" }));
    fireEvent.change(screen.getByLabelText("Title"), {
      target: { value: "Finalize release checklist" },
    });
    fireEvent.change(screen.getByLabelText("Details"), {
      target: { value: "Verify all smoke tests pass." },
    });
    fireEvent.change(screen.getByLabelText("Person Responsible"), {
      target: { value: "Jordan Hayes" },
    });
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Add Card" }));

    const todoCol = screen.getByTestId("column-col-todo");
    expect(within(todoCol).getByText("Finalize release checklist")).toBeInTheDocument();
    expect(within(todoCol).getByText("Verify all smoke tests pass.")).toBeInTheDocument();
    expect(within(todoCol).getByText("Jordan Hayes")).toBeInTheDocument();
    expect(screen.getByText(/12 active cards/i)).toBeInTheDocument();
  });

  it("deletes a card from a column", () => {
    render(<KanbanBoard />);

    expect(screen.getByText("Audit API rate limiting")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Delete Audit API rate limiting" }));

    expect(screen.queryByText("Audit API rate limiting")).not.toBeInTheDocument();
    expect(screen.getByText(/10 active cards/i)).toBeInTheDocument();
  });

  it("toggles between Day and Night modes", () => {
    render(<KanbanBoard />);

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch to Night mode" }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Switch to Day mode" }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
