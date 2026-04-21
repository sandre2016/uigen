import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, test, expect } from "vitest";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

afterEach(cleanup);

test("str_replace_editor create shows Creating filename", () => {
  render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/components/Card.jsx" }} state="result" />);
  expect(screen.getByText("Creating Card.jsx")).toBeDefined();
});

test("str_replace_editor str_replace shows Editing filename", () => {
  render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "str_replace", path: "/App.jsx" }} state="result" />);
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("str_replace_editor insert shows Editing filename", () => {
  render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "insert", path: "/App.jsx" }} state="result" />);
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("str_replace_editor view shows Reading filename", () => {
  render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "view", path: "/src/index.tsx" }} state="result" />);
  expect(screen.getByText("Reading index.tsx")).toBeDefined();
});

test("str_replace_editor undo_edit shows Undoing edit in filename", () => {
  render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "undo_edit", path: "/App.jsx" }} state="result" />);
  expect(screen.getByText("Undoing edit in App.jsx")).toBeDefined();
});

test("file_manager rename shows Renaming filename", () => {
  render(<ToolInvocationBadge toolName="file_manager" args={{ command: "rename", path: "/old.jsx" }} state="result" />);
  expect(screen.getByText("Renaming old.jsx")).toBeDefined();
});

test("file_manager delete shows Deleting filename", () => {
  render(<ToolInvocationBadge toolName="file_manager" args={{ command: "delete", path: "/utils.ts" }} state="result" />);
  expect(screen.getByText("Deleting utils.ts")).toBeDefined();
});

test("unknown tool shows raw toolName", () => {
  render(<ToolInvocationBadge toolName="unknown_tool" args={{}} state="result" />);
  expect(screen.getByText("unknown_tool")).toBeDefined();
});

test("state result shows green dot and no spinner", () => {
  const { container } = render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} state="result" />);
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("state pending shows spinner and no green dot", () => {
  const { container } = render(<ToolInvocationBadge toolName="str_replace_editor" args={{ command: "create", path: "/App.jsx" }} state="call" />);
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});
