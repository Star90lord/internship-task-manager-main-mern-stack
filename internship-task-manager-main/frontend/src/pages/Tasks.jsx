import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import api from "../api/api";
import "../styles/tasks.css";

const normalizeTask = (task) => {
  if (!task) return null;

  const unwrappedTask = task.task || task;
  const taskId = unwrappedTask._id || unwrappedTask.id || unwrappedTask.taskId;

  if (!taskId) return null;

  return {
    ...unwrappedTask,
    _id: taskId.toString(),
  };
};

const extractTask = (payload) => {
  const responsePayload = payload?.data || payload;

  return normalizeTask(
    responsePayload?.data?.task ||
      responsePayload?.task ||
      responsePayload?.data ||
      responsePayload
  );
};

const extractTasks = (payload) => {
  const responsePayload = payload?.data || payload;
  const taskList =
    (Array.isArray(responsePayload?.data?.data) && responsePayload.data.data) ||
    (Array.isArray(responsePayload?.data?.tasks) && responsePayload.data.tasks) ||
    (Array.isArray(responsePayload?.tasks) && responsePayload.tasks) ||
    (Array.isArray(responsePayload?.data) && responsePayload.data) ||
    (Array.isArray(responsePayload) && responsePayload) ||
    [];

  return taskList.map(normalizeTask).filter(Boolean);
};

const formatDate = (date) => {
  if (!date) return "No due date";

  return new Date(date).toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPriorityColor = (priority) => {
  const colors = {
    low: "#15803d",
    medium: "#b45309",
    high: "#b91c1c",
  };
  return colors[priority?.toLowerCase()] || "#475569";
};

const getCategoryBadgeStyle = (category) => {
  const colors = {
    work: "#2563eb",
    study: "#7c3aed",
    personal: "#be185d",
    health: "#15803d",
    finance: "#b45309",
    errand: "#7c2d12",
    other: "#475569",
  };
  return colors[category?.toLowerCase()] || "#475569";
};

export default function Tasks() {
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("other");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const completedCount = tasks.filter((task) => task.status === "completed").length;
  const pendingCount = tasks.length - completedCount;

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/tasks");
      setTasks(extractTasks(res.data));
    } catch (err) {
      console.error("Error loading tasks:", err);
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    loadTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      const taskData = {
        title: title.trim(),
        description: description.trim(),
        priority,
        category,
        dueDate: dueDate || undefined,
      };

      const res = await api.post("/tasks", taskData);
      const newTask = extractTask(res.data);

      if (!newTask) {
        throw new Error("Task was created, but the response format was invalid");
      }

      setTasks((currentTasks) => [newTask, ...currentTasks]);
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
      setCategory("other");
      setSuccessMessage("Task created successfully");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error("Error adding task:", err);
      setError(err.response?.data?.message || "Failed to create task");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleTask = async (id) => {
    try {
      const task = tasks.find((currentTask) => currentTask._id === id);
      if (!task) return;

      const newStatus = task.status === "completed" ? "pending" : "completed";
      const res = await api.patch(`/tasks/${id}`, { status: newStatus });
      const updatedTask =
        extractTask(res.data) || {
          ...task,
          status: newStatus,
          completed: newStatus === "completed",
        };

      setTasks((currentTasks) =>
        currentTasks.map((currentTask) =>
          currentTask._id === id ? updatedTask : currentTask
        )
      );
      setError("");
    } catch (err) {
      console.error("Error toggling task:", err);
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks((currentTasks) =>
        currentTasks.filter((currentTask) => currentTask._id !== id)
      );
      setSuccessMessage("Task deleted successfully");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting task:", err);
      setError(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <main className="tasks-page">
        <div className="loading-spinner">
          <p>Loading your tasks...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="tasks-page">
      <section className="tasks-header">
        <div>
          <h2>My Tasks</h2>
          {user?.name && <p className="user-greeting">Welcome, {user.name}!</p>}
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </section>

      {error && <div className="alert error-alert">{error}</div>}
      {successMessage && <div className="alert success-alert">{successMessage}</div>}

      <section className="task-input-container">
        <div className="task-input">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            disabled={submitting}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            disabled={submitting}
            rows="2"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            disabled={submitting}
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            disabled={submitting}
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={submitting}
          >
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="personal">Personal</option>
            <option value="health">Health</option>
            <option value="finance">Finance</option>
            <option value="errand">Errand</option>
            <option value="other">Other</option>
          </select>
          <button onClick={addTask} disabled={submitting}>
            {submitting ? "Adding..." : "+ Add Task"}
          </button>
        </div>
      </section>

      <section className="tasks-stats">
        <span>Total: {tasks.length}</span>
        <span>Pending: {pendingCount}</span>
        <span>Completed: {completedCount}</span>
      </section>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="no-tasks">
            <p>No tasks yet. Create one to get started.</p>
          </li>
        ) : (
          tasks.map((task) => (
            <li
              key={task._id}
              className={`task-item ${task.status === "completed" ? "completed" : ""}`}
            >
              <div className="task-card-main">
                <label className="task-status-toggle">
                  <input
                    type="checkbox"
                    checked={task.status === "completed"}
                    onChange={() => toggleTask(task._id)}
                    disabled={submitting}
                  />
                  <span>{task.status === "completed" ? "Done" : "Pending"}</span>
                </label>

                <div className="task-content">
                  <div className="task-title-row">
                    <h3>{task.title || "Untitled task"}</h3>
                    <span
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityColor(task.priority) }}
                    >
                      {(task.priority || "medium").toUpperCase()}
                    </span>
                  </div>

                  <p className="task-description">
                    {task.description || "No description added."}
                  </p>

                  <div className="task-meta">
                    <span className="due-date">Due: {formatDate(task.dueDate)}</span>
                    <span
                      className="category-badge"
                      style={{ backgroundColor: getCategoryBadgeStyle(task.category) }}
                    >
                      {task.category || "other"}
                    </span>
                    <span className="status-badge">
                      {(task.status || "pending").replace("_", " ")}
                    </span>
                  </div>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
                disabled={submitting}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
