import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { validateForm } from "../taskValidation";

const emptyForm = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function TaskForm({ task, onSave, onClose, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(task ? {
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    } : emptyForm);
    setFieldErrors({});
    setError("");
  }, [task]);

  function change(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
    setError("");
  }

  async function submit(event) {
    event.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError("");
      return;
    }

    setFieldErrors({});
    setError("");
    try {
      await onSave({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div><span className="eyebrow">TASK DETAILS</span><h2 id="form-title">{task ? "Edit task" : "Create a task"}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={20}/></button>
        </div>
        <form onSubmit={submit} className="task-form">
          <label htmlFor="task-title">Task title <span>*</span><input id="task-title" name="title" value={form.title} onChange={change} maxLength={100} placeholder="e.g. Complete DBMS assignment" required aria-invalid={Boolean(fieldErrors.title)} aria-describedby={fieldErrors.title ? "task-title-error" : undefined} autoFocus /></label>
          {fieldErrors.title && <p id="task-title-error" className="form-error" role="alert">{fieldErrors.title}</p>}
          <label htmlFor="task-description">Description<textarea id="task-description" name="description" value={form.description} onChange={change} maxLength={500} rows="3" placeholder="Add a few details..." aria-invalid={Boolean(fieldErrors.description)} aria-describedby={fieldErrors.description ? "task-description-error" : undefined} /></label>
          {fieldErrors.description && <p id="task-description-error" className="form-error" role="alert">{fieldErrors.description}</p>}
          <div className="form-grid">
            <div>
              <label htmlFor="task-priority">Priority<select id="task-priority" name="priority" value={form.priority} onChange={change} aria-invalid={Boolean(fieldErrors.priority)} aria-describedby={fieldErrors.priority ? "task-priority-error" : undefined}><option>Low</option><option>Medium</option><option>High</option></select></label>
              {fieldErrors.priority && <p id="task-priority-error" className="form-error" role="alert">{fieldErrors.priority}</p>}
            </div>
            <div>
              <label htmlFor="task-status">Status<select id="task-status" name="status" value={form.status} onChange={change} aria-invalid={Boolean(fieldErrors.status)} aria-describedby={fieldErrors.status ? "task-status-error" : undefined}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
              {fieldErrors.status && <p id="task-status-error" className="form-error" role="alert">{fieldErrors.status}</p>}
            </div>
          </div>
          <label htmlFor="task-due-date">Due date<input id="task-due-date" type="date" name="dueDate" value={form.dueDate} onChange={change} aria-invalid={Boolean(fieldErrors.dueDate)} aria-describedby={fieldErrors.dueDate ? "task-due-date-error" : undefined}/></label>
          {fieldErrors.dueDate && <p id="task-due-date-error" className="form-error" role="alert">{fieldErrors.dueDate}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Add task"}</button></div>
        </form>
      </section>
    </div>
  );
}
