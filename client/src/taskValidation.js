const priorities = ["Low", "Medium", "High"];
const statuses = ["Pending", "In Progress", "Completed"];

function isValidDateOnly(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year
    && date.getMonth() === month - 1
    && date.getDate() === day;
}

export function validateForm(form) {
  const errors = {};
  const title = form.title.trim();
  const description = form.description.trim();

  if (!title) {
    errors.title = "Task title is required.";
  } else if (title.length < 2) {
    errors.title = "Task title must contain at least 2 characters.";
  } else if (title.length > 100) {
    errors.title = "Task title cannot exceed 100 characters.";
  }

  if (description.length > 500) {
    errors.description = "Description cannot exceed 500 characters.";
  }

  if (!priorities.includes(form.priority)) {
    errors.priority = "Please select a valid priority.";
  }

  if (!statuses.includes(form.status)) {
    errors.status = "Please select a valid status.";
  }

  if (form.dueDate && !isValidDateOnly(form.dueDate)) {
    errors.dueDate = "Please enter a valid due date.";
  }

  return errors;
}
