import { Router } from "express";
import { body, param, query, validationResult } from "express-validator";
import Task from "../models/Task.js";

const router = Router();

function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Please check the submitted information.",
      errors: errors.array().map((item) => item.msg)
    });
  }
  next();
}

function rejectUnknownFields(req, res, next) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Please submit task data as a JSON object.",
      errors: ["Task data must be a JSON object."]
    });
  }

  const allowedFields = ["title", "description", "priority", "status", "dueDate"];
  const unknownFields = Object.keys(req.body || {}).filter((field) => !allowedFields.includes(field));

  if (unknownFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Please check the submitted information.",
      errors: [`Unexpected field(s): ${unknownFields.join(", ")}.`]
    });
  }
  next();
}

function rejectEmptyUpdate(req, res, next) {
  if (Object.keys(req.body || {}).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide at least one task field to update.",
      errors: ["An update must include at least one valid task field."]
    });
  }
  next();
}

function isValidDateOnly(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

const taskFields = [
  body("title").optional().isString().trim().isLength({ min: 2, max: 100 })
    .withMessage("Title must be between 2 and 100 characters."),
  body("description").optional().isString().trim().isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),
  body("priority").optional().isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium or High."),
  body("status").optional().isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Status is not valid."),
  body("dueDate").optional({ nullable: true }).custom((value) => value === null || isValidDateOnly(value))
    .withMessage("Due date must be a valid date.")
];

router.get(
  "/",
  [
    query("status").optional().isIn(["Pending", "In Progress", "Completed"]),
    query("search").optional().isString().trim().isLength({ max: 100 })
  ],
  validateRequest,
  async (req, res) => {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } }
      ];
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  }
);

router.post(
  "/",
  [
    body("title").isString().trim().isLength({ min: 2, max: 100 })
      .withMessage("Title must be between 2 and 100 characters."),
    ...taskFields.slice(1)
  ],
  rejectUnknownFields,
  validateRequest,
  async (req, res) => {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  }
);

router.get("/:id", [param("id").isMongoId().withMessage("Invalid task ID.")], validateRequest, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found." });
  res.json({ success: true, data: task });
});

router.put(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid task ID."), ...taskFields],
  rejectUnknownFields,
  rejectEmptyUpdate,
  validateRequest,
  async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, message: "Task not found." });
    res.json({ success: true, data: task });
  }
);

router.delete("/:id", [param("id").isMongoId().withMessage("Invalid task ID.")], validateRequest, async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ success: false, message: "Task not found." });
  res.json({ success: true, message: "Task deleted successfully." });
});

export default router;
