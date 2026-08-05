import { useEffect, useMemo, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";

import {
  getTasks,
  createTask,
  updateTask,
  archiveTask,
} from "../services/task.service";

import { getMyProjects } from "../services/project.service";

export default function Tasks() {
 
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [editingTask, setEditingTask] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project: "",
    status: "Todo",
    priority: "Medium",
    dueDate: "",
  });

  const loadTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.tasks || []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load tasks");
    }
  };

  const loadProjects = async () => {
    try {
      const response = await getMyProjects();
      setProjects(response.projects || []);

      if (response.projects?.length) {
        setFormData((prev) => ({
          ...prev,
          project: response.projects[0]._id,
        }));
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to load projects");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await Promise.all([loadTasks(), loadProjects()]);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateTask = async () => {
    if (!formData.title.trim()) {
      toast.error("Task title is required");
      return;
    }

    try {
      await createTask(formData);

      toast.success("Task created successfully");

      setFormData({
        title: "",
        description: "",
        project: projects.length > 0 ? projects[0]._id : "",
        status: "Todo",
        priority: "Medium",
        dueDate: "",
      });

      loadTasks();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Unable to create task");
    }
  };
  // ==========================
  // Edit Task
  // ==========================

  const handleEditTask = (task) => {
    setEditingTask(task);

    setFormData({
      title: task.title,
      description: task.description || "",
      project: task.project?._id,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : "",
    });
  };

  // ==========================
  // Update Task
  // ==========================

  const handleUpdateTask = async () => {
    try {
      await updateTask(editingTask._id, formData);

      toast.success("Task updated successfully");

      setEditingTask(null);

      setFormData({
        title: "",
        description: "",
        project: projects.length > 0 ? projects[0]._id : "",
        status: "Todo",
        priority: "Medium",
        dueDate: "",
      });

      loadTasks();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to update task");
    }
  };

  // ==========================
  // Archive Task
  // ==========================

  const handleArchiveTask = async (id) => {
    const confirmArchive = window.confirm("Archive this task?");

    if (!confirmArchive) return;

    try {
      await archiveTask(id);

      toast.success("Task archived successfully");

      loadTasks();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to archive task");
    }
  };

  // ==========================
  // Search
  // ==========================

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      return (
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        (task.description || "").toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [tasks, search]);

  return (
  <MainLayout title="Tasks">

    {/* ================= HEADER ================= */}

    <section className="page-header">

      <div>

        <h1 className="page-title">
          ✅ Task Management
        </h1>

        <p className="page-subtitle">
          Manage tasks, priorities and deadlines efficiently.
        </p>

      </div>

    </section>

    {/* ================= STATS ================= */}

    <section className="stats-grid">

      <div className="stat-card">

        <h3>Total Tasks</h3>

        <h1>{tasks.length}</h1>

      </div>

      <div className="stat-card">

        <h3>Todo</h3>

        <h1>
          {tasks.filter(
            (t) => t.status === "Todo"
          ).length}
        </h1>

      </div>

      <div className="stat-card">

        <h3>In Progress</h3>

        <h1>
          {tasks.filter(
            (t) => t.status === "In Progress"
          ).length}
        </h1>

      </div>

      <div className="stat-card">

        <h3>Completed</h3>

        <h1>
          {tasks.filter(
            (t) => t.status === "Done"
          ).length}
        </h1>

      </div>

    </section>

    {/* ================= SEARCH ================= */}

    <section className="search-section">

      <input
        type="text"
        placeholder="🔍 Search Tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

    </section>

    {/* ================= FORM ================= */}

    <section className="form-card">

      <div className="card-header">

        <h2>

          {editingTask
            ? "✏ Update Task"
            : "🚀 Create Task"}

        </h2>

        <p>

          Create and manage project tasks.

        </p>

      </div>

      <div className="project-form">

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={formData.description}
          onChange={handleChange}
        />

        <select
          name="project"
          value={formData.project}
          onChange={handleChange}
        >

          {projects.map((project) => (

            <option
              key={project._id}
              value={project._id}
            >
              {project.name}
            </option>

          ))}

        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >

          <option>Todo</option>

          <option>In Progress</option>

          <option>Review</option>

          <option>Done</option>

        </select>

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >

          <option>Low</option>

          <option>Medium</option>

          <option>High</option>

          <option>Critical</option>

        </select>

        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />

        {editingTask ? (

          <button
            className="primary-btn"
            onClick={handleUpdateTask}
          >
            💾 Save Changes
          </button>

        ) : (

          <button
            className="primary-btn"
            onClick={handleCreateTask}
          >
            ➕ Create Task
          </button>

        )}

      </div>

    </section>

    {/* ================= TASK LIST ================= */}
    {/* ================= TASK LIST ================= */}

{loading ? (

  <div className="loading-container">

    <h2>Loading Tasks...</h2>

  </div>

) : filteredTasks.length === 0 ? (

  <div className="empty-workspace">

    <div style={{ fontSize: "70px" }}>
      ✅
    </div>

    <h2>No Tasks Found</h2>

    <p>
      Create your first task to start tracking your work.
    </p>

  </div>

) : (

  <div className="project-grid">

    {filteredTasks.map((task) => (

      <div
        key={task._id}
        className="project-card"
      >

        {/* Header */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >

          <div>

            <h2>{task.title}</h2>

            <p className="project-description">

              {task.description ||
                "No description available."}

            </p>

          </div>

        </div>

        {/* Information */}

        <div className="project-meta">

          <p>

            <strong>📂 Project :</strong>{" "}

            {task.project?.name}

          </p>

          <p>

            <strong>👤 Assignee :</strong>{" "}

            {task.assignee
              ? `${task.assignee.firstName} ${task.assignee.lastName}`
              : "Unassigned"}

          </p>

          <p>

            <strong>Status :</strong>{" "}

            <span
              className={`status-badge ${task.status
                .replace(/\s+/g, "-")
                .toLowerCase()}`}
            >
              {task.status}
            </span>

          </p>

          <p>

            <strong>Priority :</strong>{" "}

            <span
              className={`priority-badge ${task.priority.toLowerCase()}`}
            >
              {task.priority}
            </span>

          </p>

          <p>

            <strong>📅 Due :</strong>{" "}

            {task.dueDate
              ? new Date(
                  task.dueDate
                ).toLocaleDateString()
              : "Not Set"}

          </p>

        </div>

        {/* Progress */}

        <div
          style={{
            marginTop: "18px",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >

            <span>Progress</span>

            <strong>

              {task.status === "Done"
                ? "100%"
                : task.status === "Review"
                ? "80%"
                : task.status === "In Progress"
                ? "55%"
                : "20%"}

            </strong>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width:
                  task.status === "Done"
                    ? "100%"
                    : task.status === "Review"
                    ? "80%"
                    : task.status === "In Progress"
                    ? "55%"
                    : "20%",
              }}
            />

          </div>

        </div>

        {/* Footer */}

        <div className="project-footer">

          <button
            className="edit-btn"
            onClick={() =>
              handleEditTask(task)
            }
          >
            ✏ Edit
          </button>

          <button
            className="primary-btn"
            onClick={() =>
              toast.success(
                "Task Details Coming Soon"
              )
            }
          >
            📋 Open
          </button>

          <button
            className="delete-btn"
            onClick={() =>
              handleArchiveTask(
                task._id
              )
            }
          >
            🗑 Archive
          </button>

        </div>

      </div>

    ))}

  </div>

)}

</MainLayout>
);
}