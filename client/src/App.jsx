import { useCallback, useEffect, useMemo, useState } from "react";
import { BookOpenCheck, CheckCircle2, ClipboardList, Plus, Search, Sparkles } from "lucide-react";
import { taskApi } from "./api";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";

const filters = ["All", "Pending", "In Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await taskApi.getAll();
      setTasks(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === "All" || task.status === filter;
    const term = search.toLowerCase();
    const matchesSearch = task.title.toLowerCase().includes(term) || (task.description || "").toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  }), [tasks, filter, search]);

  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "Pending").length,
    progress: tasks.filter((t) => t.status === "In Progress").length,
    completed: tasks.filter((t) => t.status === "Completed").length
  }), [tasks]);

  function openCreate() { setEditingTask(null); setShowForm(true); }
  function openEdit(task) { setEditingTask(task); setShowForm(true); }
  function closeForm() { setShowForm(false); setEditingTask(null); }

  async function saveTask(data) {
    setSaving(true);
    try {
      if (editingTask) {
        const result = await taskApi.update(editingTask._id, data);
        setTasks((current) => current.map((t) => t._id === result.data._id ? result.data : t));
        setNotice("Task updated successfully.");
      } else {
        const result = await taskApi.create(data);
        setTasks((current) => [result.data, ...current]);
        setNotice("Task created successfully.");
      }
      closeForm();
      window.setTimeout(() => setNotice(""), 3000);
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) return;
    try {
      await taskApi.remove(task._id);
      setTasks((current) => current.filter((t) => t._id !== task._id));
      setNotice("Task deleted.");
      window.setTimeout(() => setNotice(""), 3000);
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(task) {
    const status = task.status === "Completed" ? "Pending" : "Completed";
    try {
      const result = await taskApi.update(task._id, { status });
      setTasks((current) => current.map((t) => t._id === task._id ? result.data : t));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><BookOpenCheck size={20}/></span>StudyFlow</a><span className="topbar-note"><span className="online-dot"/> Your study space</span></header>
      <section className="hero">
        <div><span className="eyebrow"><Sparkles size={14}/> PLAN · FOCUS · ACHIEVE</span><h1>Make room for<br/><em>great work.</em></h1><p>A clear plan turns busy days into meaningful progress. Keep your student tasks in one place.</p><button className="button primary hero-button" onClick={openCreate}><Plus size={18}/> Add a task</button></div>
        <div className="hero-art" aria-hidden="true"><div className="art-circle"/><div className="art-card"><div className="art-card-head"><span/> TODAY'S FOCUS</div><div className="art-line long"/><div className="art-line medium"/><div className="art-check"><CheckCircle2 size={17}/> Keep moving forward</div></div><div className="art-spark">✳</div></div>
      </section>

      <section className="stats-grid" aria-label="Task summary">
        <div className="stat-card"><span className="stat-icon purple"><ClipboardList size={19}/></span><span className="stat-label">Total tasks</span><strong>{counts.total}</strong></div>
        <div className="stat-card"><span className="stat-icon orange"><BookOpenCheck size={19}/></span><span className="stat-label">Pending</span><strong>{counts.pending}</strong></div>
        <div className="stat-card"><span className="stat-icon blue"><Sparkles size={19}/></span><span className="stat-label">In progress</span><strong>{counts.progress}</strong></div>
        <div className="stat-card"><span className="stat-icon green"><CheckCircle2 size={19}/></span><span className="stat-label">Completed</span><strong>{counts.completed}</strong></div>
      </section>

      <section className="tasks-section">
        <div className="section-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>My tasks <span>{visibleTasks.length}</span></h2></div><button className="button primary add-small" onClick={openCreate}><Plus size={17}/> New task</button></div>
        <div className="toolbar"><div className="filter-tabs">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><label className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks"/></label></div>
        {notice && <div className="notice" role="status">{notice}</div>}
        {error && <div className="error-banner" role="alert">{error} <button onClick={loadTasks}>Retry</button></div>}
        {loading ? <div className="empty-state">Loading your tasks...</div> : visibleTasks.length ? <div className="task-list">{visibleTasks.map((task) => <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={deleteTask} onStatusChange={changeStatus}/>)}</div> : <div className="empty-state"><span className="empty-icon"><ClipboardList size={25}/></span><h3>{search || filter !== "All" ? "No matching tasks" : "A fresh start"}</h3><p>{search || filter !== "All" ? "Try another search or filter." : "Add your first task and start planning your progress."}</p>{!search && filter === "All" && <button className="button primary" onClick={openCreate}><Plus size={17}/> Create your first task</button>}</div>}
      </section>
      <footer>StudyFlow · Small steps, steady progress.</footer>
      {showForm && <TaskForm task={editingTask} onSave={saveTask} onClose={closeForm} saving={saving}/>}
    </main>
  );
}
