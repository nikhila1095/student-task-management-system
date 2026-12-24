import assert from "node:assert/strict";
import test from "node:test";
import { validateForm } from "../src/taskValidation.js";

const validForm = {
  title: "Complete assignment",
  description: "Review the lecture notes",
  priority: "Medium",
  status: "Pending",
  dueDate: "2026-12-27"
};

test("accepts valid task form data", () => {
  assert.deepEqual(validateForm(validForm), {});
});

test("rejects blank and whitespace-only titles", () => {
  assert.equal(validateForm({ ...validForm, title: "" }).title, "Task title is required.");
  assert.equal(validateForm({ ...validForm, title: "   " }).title, "Task title is required.");
});

test("enforces title and description length limits", () => {
  assert.equal(validateForm({ ...validForm, title: "A" }).title, "Task title must contain at least 2 characters.");
  assert.equal(validateForm({ ...validForm, title: "T".repeat(101) }).title, "Task title cannot exceed 100 characters.");
  assert.equal(validateForm({ ...validForm, description: "D".repeat(501) }).description, "Description cannot exceed 500 characters.");
});

test("rejects unsupported priority and status values", () => {
  const errors = validateForm({ ...validForm, priority: "Urgent", status: "Started" });
  assert.equal(errors.priority, "Please select a valid priority.");
  assert.equal(errors.status, "Please select a valid status.");
});

test("allows an empty due date and rejects invalid calendar dates", () => {
  assert.equal(validateForm({ ...validForm, dueDate: "" }).dueDate, undefined);
  assert.equal(validateForm({ ...validForm, dueDate: "2026-02-29" }).dueDate, "Please enter a valid due date.");
});
