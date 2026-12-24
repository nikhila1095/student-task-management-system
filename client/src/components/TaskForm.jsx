import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = { title: "", description: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function TaskForm({ task, onSave, onClose, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(task ? {
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
    } : emptyForm);
    setError("");
  }, [task]);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      setError("Please enter a title with at least 2 characters.");
      return;
    }
    setError("");
    try {
      await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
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
          <label>Task title <span>*</span><input name="title" value={form.title} onChange={change} maxLength="100" placeholder="e.g. Complete DBMS assignment" required autoFocus /></label>
          <label>Description<textarea name="description" value={form.description} onChange={change} maxLength="500" rows="3" placeholder="Add a few details..." /></label>
          <div className="form-grid">
            <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
          </div>
          <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Add task"}</button></div>
        </form>
      </section>
    </div>
  );
}
