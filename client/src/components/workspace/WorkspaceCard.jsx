import { FaFolderOpen, FaEdit, FaArchive } from "react-icons/fa";

export default function WorkspaceCard({
  workspace,
  onEdit,
  onDelete,
}) {
  return (
    <div className="workspace-card">

      <div className="workspace-header">
        <div
          className="workspace-icon"
          style={{
            backgroundColor: workspace.color || "#2563eb",
          }}
        >
          <FaFolderOpen />
        </div>

        <div>
          <h3>{workspace.name}</h3>
          <p>{workspace.description || "No description"}</p>
        </div>
      </div>

      <div className="workspace-footer">

        <button
          className="edit-btn"
          onClick={() => onEdit(workspace)}
        >
          <FaEdit />
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(workspace._id)}
        >
          <FaArchive />
          Archive
        </button>

      </div>

    </div>
  );
}