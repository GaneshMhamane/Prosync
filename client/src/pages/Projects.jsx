import { useEffect, useMemo, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";
import {
  getMyProjects,
  createProject,
  updateProject,
  archiveProject,
} from "../services/project.service";

import { getMyWorkspaces } from "../services/workspace.service";

export default function Projects() {


  // ==========================
  // State
  // ==========================

  const [projects, setProjects] = useState([]);
  const [workspaces, setWorkspaces] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [editingProject, setEditingProject] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    workspaceId: "",
    status: "Planning",
    color: "#2563EB",
    startDate: "",
    endDate: "",
  });

  // ==========================
  // Load Data
  // ==========================

  const loadProjects = async () => {
    try {
      const response = await getMyProjects();

      setProjects(response.projects || []);
    } catch (error) {
      console.error(error);

      toast.error("Unable to load projects");
    }
  };

  const loadWorkspaces = async () => {
    try {
      const response = await getMyWorkspaces();

      setWorkspaces(response.workspaces || []);

      if (response.workspaces && response.workspaces.length > 0) {
        setFormData((prev) => ({
          ...prev,
          workspaceId: response.workspaces[0]._id,
        }));
      }
    } catch (error) {
      console.error(error);

      toast.error("Unable to load workspaces");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      await Promise.all([loadProjects(), loadWorkspaces()]);

      setLoading(false);
    };

    fetchData();
  }, []);

  // ==========================
  // Handle Inputs
  // ==========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Create Project
  // ==========================

  const handleCreateProject = async () => {
    if (!formData.name.trim()) {
      toast.error("Project name is required");

      return;
    }

    try {
      await createProject(formData);

      toast.success("Project created successfully");

      setFormData({
        name: "",
        description: "",
        workspaceId: workspaces.length > 0 ? workspaces[0]._id : "",
        status: "Planning",
        color: "#2563EB",
        startDate: "",
        endDate: "",
      });

      loadProjects();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to create project");
    }
  };

  // ==========================
  // Edit
  // ==========================

  const handleEditProject = (project) => {
    setEditingProject(project);

    setFormData({
      name: project.name,
      description: project.description || "",
      workspaceId: project.workspace?._id,
      status: project.status,
      color: project.color,
      startDate: project.startDate?.substring(0, 10) || "",
      endDate: project.endDate?.substring(0, 10) || "",
    });
  };

  // ==========================
  // Update
  // ==========================

  const handleUpdateProject = async () => {
    try {
      await updateProject(editingProject._id, formData);

      toast.success("Project updated successfully");

      setEditingProject(null);

      loadProjects();
    } catch (error) {
      console.error(error);

      toast.error("Unable to update project");
    }
  };
  // ==========================
  // Archive Project
  // ==========================

  const handleArchiveProject = async (id) => {
    const confirmArchive = window.confirm("Archive this project?");

    if (!confirmArchive) return;

    try {
      await archiveProject(id);

      toast.success("Project archived successfully");

      loadProjects();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to archive project");
    }
  };

  // ==========================
  // Search
  // ==========================

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      return (
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        (project.description || "").toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [projects, search]);

  // ==========================
  // JSX
  // ==========================
return (
  <MainLayout title="Projects">

    {/* ================= HEADER ================= */}

    <section className="page-header">

      <div>

        <h1 className="page-title">
          📂 Project Management
        </h1>

        <p className="page-subtitle">
          Organize, track and manage all your projects in one place.
        </p>

      </div>

    </section>

    {/* ================= DASHBOARD STATS ================= */}

    <section className="stats-grid">

      <div className="stat-card">

        <h3>Total Projects</h3>

        <h1>{projects.length}</h1>

      </div>

      <div className="stat-card">

        <h3>Workspaces</h3>

        <h1>{workspaces.length}</h1>

      </div>

      <div className="stat-card">

        <h3>Active</h3>

        <h1>
          {
            projects.filter(
              (p) => p.status === "Active"
            ).length
          }
        </h1>

      </div>

      <div className="stat-card">

        <h3>Completed</h3>

        <h1>
          {
            projects.filter(
              (p) => p.status === "Completed"
            ).length
          }
        </h1>

      </div>

    </section>

    {/* ================= SEARCH ================= */}

    <section className="search-section">

      <input
        type="text"
        placeholder="🔍 Search projects..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

    </section>

    {/* ================= CREATE PROJECT ================= */}

    <section className="form-card">

      <div className="card-header">

        <h2>

          {editingProject
            ? "✏ Update Project"
            : "🚀 Create New Project"}

        </h2>

        <p>

          Fill the details below.

        </p>

      </div>

      <div className="workspace-form">

        <input
          type="text"
          name="name"
          placeholder="Project Name"
          value={formData.name}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Project Description"
          value={formData.description}
          onChange={handleChange}
        />

        <select
          name="workspaceId"
          value={formData.workspaceId}
          onChange={handleChange}
        >
          {workspaces.map((workspace) => (

            <option
              key={workspace._id}
              value={workspace._id}
            >
              {workspace.name}
            </option>

          ))}
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >

          <option value="Planning">
            Planning
          </option>

          <option value="Active">
            Active
          </option>

          <option value="Completed">
            Completed
          </option>

          <option value="Archived">
            Archived
          </option>

        </select>

        <div className="color-picker">

          <label>Project Color</label>

          <input
            type="color"
            name="color"
            value={formData.color}
            onChange={handleChange}
          />

        </div>

        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
        />

        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
        />

        {editingProject ? (

          <button
            className="primary-btn"
            onClick={handleUpdateProject}
          >
            💾 Save Changes
          </button>

        ) : (

          <button
            className="primary-btn"
            onClick={handleCreateProject}
          >
            ➕ Create Project
          </button>

        )}

      </div>

    </section>

    {/* ================= PROJECT LIST ================= */}
    {/* ================= PROJECT LIST ================= */}

{loading ? (

  <div className="loading-container">

    <h2>Loading Projects...</h2>

  </div>

) : filteredProjects.length === 0 ? (

  <div className="empty-workspace">

    <div style={{ fontSize: "70px" }}>
      📂
    </div>

    <h2>No Projects Yet</h2>

    <p>
      Start by creating your first project.
    </p>

  </div>

) : (

  <div className="workspace-grid">

    {filteredProjects.map((project) => (

      <div
        key={project._id}
        className="workspace-card"
      >

        {/* Header */}

        <div className="workspace-card-header">

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >

            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: project.color,
              }}
            />

            <div>

              <h2>{project.name}</h2>

              <p className="workspace-description">

                {project.description ||
                  "No description available."}

              </p>

            </div>

          </div>

        </div>

        {/* Body */}

        <div
          style={{
            marginTop: "18px",
          }}
        >

          <p>

            <strong>
              🏢 Workspace :
            </strong>{" "}

            {project.workspace?.name}

          </p>

          <p>

            <strong>
              📅 Start :
            </strong>{" "}

            {project.startDate
              ? new Date(
                  project.startDate
                ).toLocaleDateString()
              : "--"}

          </p>

          <p>

            <strong>
              🏁 End :
            </strong>{" "}

            {project.endDate
              ? new Date(
                  project.endDate
                ).toLocaleDateString()
              : "--"}

          </p>

          <p>

            <strong>
              Status :
            </strong>

            <span
              className={`status-badge ${project.status.toLowerCase()}`}
            >
              {project.status}
            </span>

          </p>

        </div>

        {/* Progress */}

        <div
          style={{
            marginTop: "20px",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >

            <span>
              Progress
            </span>

            <strong>
              72%
            </strong>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: "72%",
                background: project.color,
              }}
            />

          </div>

        </div>

        {/* Footer */}

        <div className="workspace-footer">

          <button
            className="edit-btn"
            onClick={() =>
              handleEditProject(project)
            }
          >
            ✏ Edit
          </button>

          <button
            className="primary-btn"
            onClick={() =>
              toast.success(
                "Project Details Coming Soon"
              )
            }
          >
            📂 Open
          </button>

          <button
            className="delete-btn"
            onClick={() =>
              handleArchiveProject(
                project._id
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