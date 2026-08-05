import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";

import {
  getCurrentUser,
  updateProfile,
  changePassword,
} from "../services/auth.service";

import {
  getMyWorkspaces,
  updateWorkspace,
} from "../services/workspace.service";

const TABS = ["Account", "Password", "Workspace"];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Account");
  const [loading, setLoading] = useState(true);

  // ---------- ACCOUNT STATE ----------
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    bio: "",
    timezone: "Asia/Kolkata",
    theme: "light",
  });

  // ---------- PASSWORD STATE ----------
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ---------- WORKSPACE STATE ----------
  const [workspaces, setWorkspaces] = useState([]);
  const [workspaceId, setWorkspaceId] = useState("");
  const [workspaceForm, setWorkspaceForm] = useState({
    name: "",
    description: "",
    color: "#4F46E5",
    icon: "Briefcase",
  });

  // ================= LOAD SETTINGS DATA =================

  const loadAll = async () => {
    try {
      setLoading(true);

      const [userRes, workspacesRes] = await Promise.all([
        getCurrentUser(),
        getMyWorkspaces(),
      ]);

      const userData = userRes.user;

      setProfile({
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        email: userData.email || "",
        bio: userData.bio || "",
        timezone: userData.timezone || "Asia/Kolkata",
        theme: userData.theme || "light",
      });

      const list = workspacesRes.workspaces || [];
      setWorkspaces(list);

      if (list.length > 0) {
        setWorkspaceId(list[0]._id);
        setWorkspaceForm({
          name: list[0].name || "",
          description: list[0].description || "",
          color: list[0].color || "#4F46E5",
          icon: list[0].icon || "Briefcase",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to load settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  // Sync workspace form when a different workspace is selected
  useEffect(() => {
    const ws = workspaces.find((w) => w._id === workspaceId);
    if (ws) {
      setWorkspaceForm({
        name: ws.name || "",
        description: ws.description || "",
        color: ws.color || "#4F46E5",
        icon: ws.icon || "Briefcase",
      });
    }
  }, [workspaceId, workspaces]);

  // ================= ACCOUNT HANDLERS =================

  const handleProfileSave = async () => {
    if (!profile.firstName.trim() || !profile.email.trim()) {
      return toast.error("First name and email are required");
    }

    try {
      await updateProfile(profile);
      toast.success("Profile updated");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Unable to update profile");
    }
  };

  // ================= PASSWORD HANDLERS =================

  const handlePasswordSave = async () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword) {
      return toast.error("Fill in all password fields");
    }

    if (newPassword.length < 8) {
      return toast.error("New password must be at least 8 characters");
    }

    if (newPassword !== confirmPassword) {
      return toast.error("New passwords do not match");
    }

    try {
      await changePassword({ currentPassword, newPassword });
      toast.success("Password changed");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Unable to change password"
      );
    }
  };

  // ================= WORKSPACE HANDLERS =================

  const handleWorkspaceSave = async () => {
    if (!workspaceForm.name.trim()) {
      return toast.error("Workspace name is required");
    }

    try {
      const response = await updateWorkspace(workspaceId, workspaceForm);
      toast.success("Workspace updated");

      setWorkspaces((prev) =>
        prev.map((w) =>
          w._id === workspaceId ? response.workspace : w
        )
      );
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Unable to update workspace"
      );
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <MainLayout title="Settings">
      {/* ================= HEADER ================= */}
      <section className="page-header">
        <div>
          <h1 className="page-title">⚙️ Settings</h1>
          <p className="page-subtitle">
            Manage your account, password, and workspace preferences.
          </p>
        </div>
      </section>

      {/* ================= TABS ================= */}
      <section className="settings-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </section>

      {/* ================= ACCOUNT TAB ================= */}
      {activeTab === "Account" && (
        <section className="form-card">
          <div className="card-header">
            <h2>👤 Profile</h2>
            <p>Update your personal information.</p>
          </div>

          <div className="team-header">
            <input
              type="text"
              placeholder="First Name"
              value={profile.firstName}
              onChange={(e) =>
                setProfile({ ...profile, firstName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Last Name"
              value={profile.lastName}
              onChange={(e) =>
                setProfile({ ...profile, lastName: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />

            <select
              value={profile.theme}
              onChange={(e) =>
                setProfile({ ...profile, theme: e.target.value })
              }
            >
              <option value="light">Theme: Light</option>
              <option value="dark">Theme: Dark</option>
            </select>

            <input
              type="text"
              placeholder="Timezone (e.g. Asia/Kolkata)"
              value={profile.timezone}
              onChange={(e) =>
                setProfile({ ...profile, timezone: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Short bio"
              value={profile.bio}
              onChange={(e) =>
                setProfile({ ...profile, bio: e.target.value })
              }
            />

            <button className="primary-btn" onClick={handleProfileSave}>
              💾 Save Profile
            </button>
          </div>
        </section>
      )}

      {/* ================= PASSWORD TAB ================= */}
      {activeTab === "Password" && (
        <section className="form-card">
          <div className="card-header">
            <h2>🔒 Change Password</h2>
            <p>Update your account password.</p>
          </div>

          <div className="team-header">
            <input
              type="password"
              placeholder="Current Password"
              value={passwordForm.currentPassword}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  currentPassword: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordForm.newPassword}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  newPassword: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={passwordForm.confirmPassword}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  confirmPassword: e.target.value,
                })
              }
            />

            <button className="primary-btn" onClick={handlePasswordSave}>
              🔑 Update Password
            </button>
          </div>
        </section>
      )}

      {/* ================= WORKSPACE TAB ================= */}
      {activeTab === "Workspace" && (
        <section className="form-card">
          <div className="card-header">
            <h2>🏢 Workspace Settings</h2>
            <p>Only the Owner or Admin of a workspace can update it.</p>
          </div>

          {workspaces.length === 0 ? (
            <p>You don't belong to any workspace yet.</p>
          ) : (
            <div className="team-header">
              <select
                value={workspaceId}
                onChange={(e) => setWorkspaceId(e.target.value)}
              >
                {workspaces.map((workspace) => (
                  <option key={workspace._id} value={workspace._id}>
                    {workspace.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Workspace Name"
                value={workspaceForm.name}
                onChange={(e) =>
                  setWorkspaceForm({ ...workspaceForm, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Description"
                value={workspaceForm.description}
                onChange={(e) =>
                  setWorkspaceForm({
                    ...workspaceForm,
                    description: e.target.value,
                  })
                }
              />

              <input
                type="color"
                value={workspaceForm.color}
                onChange={(e) =>
                  setWorkspaceForm({ ...workspaceForm, color: e.target.value })
                }
              />

              <button className="primary-btn" onClick={handleWorkspaceSave}>
                💾 Save Workspace
              </button>
            </div>
          )}
        </section>
      )}
    </MainLayout>
  );
}
