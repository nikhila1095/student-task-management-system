import { CalendarDays, Check, Circle, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const date = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
    : "No due date";

  return (
    <article className={`task-card ${task.status === "Completed" ? "is-complete" : ""}`}>
      <button className={`complete-toggle ${task.status === "Completed" ? "checked" : ""}`} onClick={() => onStatusChange(task)} aria-label={task.status === "Completed" ? "Mark as pending" : "Mark as completed"}>
        {task.status === "Completed" ? <Check size={16}/> : <Circle size={18}/>}
      </button>
      <div className="task-content">
        <div className="task-title-row"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta"><span className={`status status-${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span><span className="due-date"><CalendarDays size={14}/>{date}</span></div>
      </div>
      <div className="task-actions">
        <button className="icon-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}><Pencil size={16}/></button>
        <button className="icon-button delete" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}><Trash2 size={16}/></button>
      </div>
    </article>
  );
}
