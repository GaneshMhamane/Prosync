import { useEffect, useState } from "react";

export default function WorkspaceModal({
  isOpen,
  onClose,
  onSubmit,
  workspace,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (workspace) {
      setName(workspace.name);
      setDescription(workspace.description || "");
    } else {
      setName("");
      setDescription("");
    }
  }, [workspace]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      name,
      description,
    });
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="modal-header">

          <h2>
            {workspace
              ? "Edit Workspace"
              : "Create Workspace"}
          </h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✖
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Workspace Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

          </div>

          <div className="form-group">

            <label>Description</label>

            <textarea
              rows="4"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

          </div>

          <div className="modal-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-btn"
            >
              {workspace
                ? "Update Workspace"
                : "Create Workspace"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}