import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import MainLayout from "../components/layout/MainLayout";
import {
  getMyWorkspaces,
  createWorkspace,
  updateWorkspace,
  deleteWorkspace,
} from "../services/workspace.service";

export default function Workspace() {
  

  // ==========================
  // STATES
  // ==========================
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingWorkspace, setEditingWorkspace] = useState(null);

  // ==========================
  // LOAD WORKSPACES
  // ==========================
  const loadWorkspaces = async () => {
    try {
      setLoading(true);

      const response = await getMyWorkspaces();

      setWorkspaces(response.workspaces || []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load workspaces");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspaces();
  }, []);

  // ==========================
  // CREATE WORKSPACE
  // ==========================
  const handleCreateWorkspace = async () => {
    if (!name.trim()) {
      toast.error("Workspace name is required");
      return;
    }

    try {
      await createWorkspace({
        name,
        description,
      });

      toast.success("Workspace created successfully");

      setName("");
      setDescription("");

      loadWorkspaces();
    } catch (error) {
      console.error(error);
      toast.error("Unable to create workspace");
    }
  };

  // ==========================
  // EDIT
  // ==========================
  const handleEditClick = (workspace) => {
    setEditingWorkspace(workspace);

    setName(workspace.name);

    setDescription(workspace.description || "");
  };

  // ==========================
  // UPDATE
  // ==========================
  const handleUpdateWorkspace = async () => {
    if (!editingWorkspace) return;

    if (!name.trim()) {
      toast.error("Workspace name is required");
      return;
    }

    try {
      await updateWorkspace(editingWorkspace._id, {
        name,
        description,
      });

      toast.success("Workspace updated");

      setEditingWorkspace(null);

      setName("");
      setDescription("");

      loadWorkspaces();
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  // ==========================
  // ARCHIVE
  // ==========================
  const handleArchiveWorkspace = async (id) => {
    const confirmDelete = window.confirm("Archive this workspace?");

    if (!confirmDelete) return;

    try {
      await deleteWorkspace(id);

      toast.success("Workspace archived");

      loadWorkspaces();
    } catch (error) {
      console.error(error);
      toast.error("Archive failed");
    }
  };

  // ==========================
  // SEARCH
  // ==========================
  const filteredWorkspaces = useMemo(() => {
    return workspaces.filter((workspace) => {
      return (
        workspace.name.toLowerCase().includes(search.toLowerCase()) ||
        (workspace.description || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [search, workspaces]);

  // ==========================
  // JSX
  // ==========================
return (
  <MainLayout title="Workspace Management">
    <section className="page-header">
      <div>
        <h1 className="page-title">🗂 Workspace Management</h1>
        <p className="page-subtitle">
          Create and organize workspaces for your team.
        </p>
      </div>
    </section>

    <section className="form-card">
      <div className="card-header">
        <h2>{editingWorkspace ? "✏ Update Workspace" : "➕ Create Workspace"}</h2>
      </div>

      <div className="workspace-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Workspace Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <textarea
            placeholder="Workspace Description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="workspace-form-actions">
          {editingWorkspace ? (
            <>
              <button className="primary-btn" onClick={handleUpdateWorkspace}>
                Update Workspace
              </button>
              <button
                className="cancel-btn"
                onClick={() => {
                  setEditingWorkspace(null);
                  setName("");
                  setDescription("");
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button className="primary-btn" onClick={handleCreateWorkspace}>
              ➕ Create Workspace
            </button>
          )}
        </div>
      </div>
    </section>

    <div className="search-section">
      <input
        type="text"
        placeholder="Search Workspace..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>

    {loading ? (
      <div className="loading-container">
        <h2>Loading workspaces...</h2>
      </div>
    ) : filteredWorkspaces.length === 0 ? (
      <div className="empty-workspace">
        <h2>No workspaces found</h2>
        <p>Create your first workspace to get started.</p>
      </div>
    ) : (
      <div className="workspace-grid">
        {filteredWorkspaces.map((workspace) => (
          <div
            key={workspace._id}
            className="workspace-card"
          >
            <div className="workspace-card-header">
              <div>
                <h2>{workspace.name}</h2>

                <p className="workspace-description">
                  {workspace.description ||
                    "No description available"}
                </p>
              </div>
            </div>

            <div className="workspace-footer">
              <button
                className="edit-btn"
                onClick={() =>
                  handleEditClick(workspace)
                }
              >
                ✏ Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleArchiveWorkspace(
                    workspace._id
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
 