import "express-async-errors";
import assert from "node:assert/strict";
import express from "express";
import test, { afterEach, beforeEach } from "node:test";
import Task from "../src/models/Task.js";
import taskRoutes from "../src/routes/taskRoutes.js";
import { errorHandler, notFound } from "../src/middleware/errorMiddleware.js";
import { createHealthHandler } from "../src/health.js";

const originalMethods = {};

function makeApp() {
  const app = express();
  app.use(express.json());
  app.use("/api/tasks", taskRoutes);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

async function request(app, method, path, body) {
  const server = app.listen(0);
  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}${path}`, {
      method,
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const payload = await response.json();
    return { status: response.status, payload };
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

function stub(method, implementation) {
  originalMethods[method] = Task[method];
  Task[method] = implementation;
}

beforeEach(() => {
  Object.keys(originalMethods).forEach((method) => {
    Task[method] = originalMethods[method];
    delete originalMethods[method];
  });
});

afterEach(() => {
  Object.keys(originalMethods).forEach((method) => {
    Task[method] = originalMethods[method];
    delete originalMethods[method];
  });
});

test("creates a task with valid data", async () => {
  const task = { _id: "task-id", title: "Study", status: "Pending" };
  stub("create", async (data) => ({ ...data, ...task }));

  const result = await request(makeApp(), "POST", "/api/tasks", { title: "Study" });
  assert.equal(result.status, 201);
  assert.equal(result.payload.data.title, "Study");
  assert.equal(result.payload.data.priority, undefined);
});

test("rejects invalid and unknown task fields before saving", async () => {
  let created = false;
  stub("create", async (data) => { created = true; return data; });

  const app = makeApp();
  const blankTitle = await request(app, "POST", "/api/tasks", { title: "   " });
  const badPriority = await request(app, "POST", "/api/tasks", { title: "Study", priority: "Urgent" });
  const unknownField = await request(app, "POST", "/api/tasks", { title: "Study", owner: "someone" });
  assert.equal(blankTitle.status, 400);
  assert.equal(badPriority.status, 400);
  assert.equal(unknownField.status, 400);
  assert.equal(created, false);
});

test("lists tasks and applies status and search filters", async () => {
  let capturedFilter;
  stub("find", (filter) => {
    capturedFilter = filter;
    return { sort: async () => [{ title: "Exam preparation" }] };
  });

  const result = await request(makeApp(), "GET", "/api/tasks?status=Completed&search=exam");
  assert.equal(result.status, 200);
  assert.equal(result.payload.count, 1);
  assert.equal(capturedFilter.status, "Completed");
  assert.deepEqual(capturedFilter.$or, [
    { title: { $regex: "exam", $options: "i" } },
    { description: { $regex: "exam", $options: "i" } }
  ]);
});

test("gets an existing task and returns 404 for a missing task", async () => {
  stub("findById", async (id) => id === "507f1f77bcf86cd799439011" ? { _id: id, title: "Study" } : null);

  const app = makeApp();
  const found = await request(app, "GET", "/api/tasks/507f1f77bcf86cd799439011");
  const missing = await request(app, "GET", "/api/tasks/507f1f77bcf86cd799439012");
  assert.equal(found.status, 200);
  assert.equal(missing.status, 404);
  assert.equal(missing.payload.message, "Task not found.");
});

test("rejects invalid task IDs for retrieval and deletion", async () => {
  const app = makeApp();
  const getResult = await request(app, "GET", "/api/tasks/not-an-id");
  const deleteResult = await request(app, "DELETE", "/api/tasks/not-an-id");
  assert.equal(getResult.status, 400);
  assert.equal(deleteResult.status, 400);
  assert.equal(getResult.payload.message, "Please check the submitted information.");
});

test("updates a task and rejects invalid or empty updates", async () => {
  let updateCalls = 0;
  stub("findByIdAndUpdate", async (id, fields, options) => {
    updateCalls += 1;
    assert.equal(id, "507f1f77bcf86cd799439011");
    assert.equal(options.runValidators, true);
    return { _id: id, title: fields.title };
  });

  const app = makeApp();
  const updated = await request(app, "PUT", "/api/tasks/507f1f77bcf86cd799439011", { title: "Revised task" });
  const invalid = await request(app, "PUT", "/api/tasks/507f1f77bcf86cd799439011", { status: "Started" });
  const empty = await request(app, "PUT", "/api/tasks/507f1f77bcf86cd799439011", {});
  assert.equal(updated.status, 200);
  assert.equal(invalid.status, 400);
  assert.equal(empty.status, 400);
  assert.equal(updateCalls, 1);
});

test("deletes an existing task and reports missing records", async () => {
  stub("findByIdAndDelete", async (id) => id.endsWith("11") ? { _id: id } : null);

  const app = makeApp();
  const deleted = await request(app, "DELETE", "/api/tasks/507f1f77bcf86cd799439011");
  const missing = await request(app, "DELETE", "/api/tasks/507f1f77bcf86cd799439012");
  assert.equal(deleted.status, 200);
  assert.equal(missing.status, 404);
});

test("returns sanitized database-unavailable responses", async () => {
  const databaseError = new Error("private connection string");
  databaseError.name = "MongooseServerSelectionError";
  stub("find", () => ({
    sort: () => Promise.reject(databaseError)
  }));

  const result = await request(makeApp(), "GET", "/api/tasks");
  assert.equal(result.status, 503);
  assert.equal(result.payload.message, "The database is temporarily unavailable. Please try again.");
  assert.equal(JSON.stringify(result.payload).includes("private connection string"), false);
});

test("validates task documents with the Mongoose schema without database access", async () => {
  const invalidTask = new Task({ title: "X", priority: "Urgent" });
  await assert.rejects(invalidTask.validate(), { name: "ValidationError" });
});

test("reports health based on MongoDB connection state", () => {
  const makeResponse = () => ({
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; }
  });

  const connectedResponse = makeResponse();
  createHealthHandler({ readyState: 1 })({}, connectedResponse);
  assert.equal(connectedResponse.statusCode, 200);
  assert.equal(connectedResponse.body.success, true);

  const disconnectedResponse = makeResponse();
  createHealthHandler({ readyState: 0 })({}, disconnectedResponse);
  assert.equal(disconnectedResponse.statusCode, 503);
  assert.equal(disconnectedResponse.body.success, false);
});
