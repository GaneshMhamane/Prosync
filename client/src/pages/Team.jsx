import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";

import {
  getMembers,
  inviteMember,
  updateRole,
  removeMember,
} from "../services/team.service";

import { getMyWorkspaces } from "../services/workspace.service";

export default function Team() {


  const [members, setMembers] = useState([]);
  const [workspaces, setWorkspaces] = useState([]);
  const [workspaceId, setWorkspaceId] = useState("");

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");

  const [loading, setLoading] = useState(true);

  // ================= LOAD WORKSPACES =================

  const loadWorkspaces = async () => {
    try {
      const response = await getMyWorkspaces();

      console.log("workspaces response:", response); // TEMP: log to check actual shape

      const list = response.workspaces || response.data || [];

      setWorkspaces(list);

      if (list.length > 0) {
        setWorkspaceId(list[0]._id);
      } else {
        // No workspaces returned — loadMembers will never fire,
        // so we must clear loading here or the page hangs forever.
        setLoading(false);
      }
    } catch (error) {
      console.error(error);

      toast.error("Unable to load workspaces");

      // Fetch failed — clear loading so the UI doesn't hang on "Loading...".
      setLoading(false);
    }
  };

  // ================= LOAD MEMBERS =================

  const loadMembers = async (id) => {
    if (!id) return;

    try {
      setLoading(true);

      const response = await getMembers(id);

      setMembers(response.members || []);
    } catch (error) {
      console.error(error);

      toast.error("Unable to load members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspaces();
  }, []);

  useEffect(() => {
    if (workspaceId) {
      loadMembers(workspaceId);
    }
  }, [workspaceId]);

  // ================= INVITE =================

  const handleInvite = async () => {
    if (!email.trim()) {
      return toast.error("Enter email");
    }

    try {
      await inviteMember({
        workspaceId,
        email,
        role,
      });

      toast.success("Member invited");

      setEmail("");

      setRole("Member");

      loadMembers(workspaceId);
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to invite member");
    }
  };

  // ================= UPDATE ROLE =================

  const handleRoleChange = async (memberId, newRole) => {
    try {
      await updateRole(memberId, newRole);

      toast.success("Role updated");

      loadMembers(workspaceId);
    } catch (error) {
      console.error(error);

      toast.error("Unable to update role");
    }
  };

  // ================= REMOVE MEMBER =================

  const handleRemove = async (memberId) => {
    if (!window.confirm("Remove this member?")) return;

    try {
      await removeMember(memberId);

      toast.success("Member removed");

      loadMembers(workspaceId);
    } catch (error) {
      console.error(error);

      toast.error("Unable to remove member");
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

 return (
  <MainLayout title="Team Management">

    {/* ================= HEADER ================= */}

    <section className="page-header">

      <div>

        <h1 className="page-title">
          👥 Team Management
        </h1>

        <p className="page-subtitle">
          Invite members, manage roles and collaborate effectively.
        </p>

      </div>

    </section>

    {/* ================= STATS ================= */}

    <section className="stats-grid">

      <div className="stat-card">

        <h3>Total Members</h3>

        <h1>{members.length}</h1>

      </div>

      <div className="stat-card">

        <h3>Admins</h3>

        <h1>
          {
            members.filter(
              (m) => m.role === "Admin"
            ).length
          }
        </h1>

      </div>

      <div className="stat-card">

        <h3>Members</h3>

        <h1>
          {
            members.filter(
              (m) => m.role === "Member"
            ).length
          }
        </h1>

      </div>

      <div className="stat-card">

        <h3>Owners</h3>

        <h1>
          {
            members.filter(
              (m) => m.role === "Owner"
            ).length
          }
        </h1>

      </div>

    </section>

    {/* ================= INVITE FORM ================= */}

    <section className="form-card">

      <div className="card-header">

        <h2>
          ➕ Invite Team Member
        </h2>

        <p>
          Add members to your workspace.
        </p>

      </div>

      <div className="team-header">

        <select
          value={workspaceId}
          onChange={(e) =>
            setWorkspaceId(e.target.value)
          }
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

        <input
          type="email"
          placeholder="Member Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        >
          <option value="Member">
            Member
          </option>

          <option value="Admin">
            Admin
          </option>

        </select>

        <button
          className="primary-btn"
          onClick={handleInvite}
        >
          📨 Invite Member
        </button>

      </div>

    </section>

    {/* ================= MEMBERS ================= */}

    {members.length === 0 ? (

      <div className="empty-workspace">

        <div
          style={{
            fontSize: "70px",
          }}
        >
          👥
        </div>

        <h2>No Team Members</h2>

        <p>
          Invite members to collaborate on your workspace.
        </p>

      </div>

    ) : (

      <div className="team-grid">

        {members.map((member) => (

          <div
            key={member._id}
            className="member-card"
          >

            {/* Avatar + Name */}

            <div className="member-top">
              <div className="member-avatar">
                {member.user.firstName
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              <div className="member-details">
                <h3>
                  {member.user.firstName}{" "}
                  {member.user.lastName}
                </h3>

                <p>
                  {member.user.email}
                </p>
              </div>
            </div>

            {/* Role */}

            <div className="member-role">

              <span
                className={`role-badge ${member.role.toLowerCase()}`}
              >
                {member.role}
              </span>

            </div>

            {/* Change Role */}

            <select
              value={member.role}
              onChange={(e) =>
                handleRoleChange(
                  member._id,
                  e.target.value
                )
              }
            >

              <option value="Owner">
                Owner
              </option>

              <option value="Admin">
                Admin
              </option>

              <option value="Member">
                Member
              </option>

            </select>

            {/* Actions */}

            <div className="member-actions">

              <button
                className="primary-btn"
                onClick={() =>
                  toast.success(
                    "Profile Page Coming Soon"
                  )
                }
              >
                👤 View
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleRemove(member._id)
                }
              >
                🗑 Remove
              </button>

            </div>

          </div>

        ))}

      </div>

    )}

  </MainLayout>
);
}
