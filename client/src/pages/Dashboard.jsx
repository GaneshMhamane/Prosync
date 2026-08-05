import { useContext } from "react";
import {
  FolderKanban,
  ClipboardList,
  Users,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import AuthContext from "../context/AuthContext";
import MainLayout from "../components/layout/MainLayout";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const stats = [
    {
      title: "Projects",
      value: "12",
      icon: <FolderKanban size={26} />,
      color: "blue",
    },
    {
      title: "Tasks",
      value: "84",
      icon: <ClipboardList size={26} />,
      color: "green",
    },
    {
      title: "Team Members",
      value: "7",
      icon: <Users size={26} />,
      color: "purple",
    },
    {
      title: "Completion",
      value: "92%",
      icon: <TrendingUp size={26} />,
      color: "orange",
    },
  ];

  const activity = [
    {
      icon: "✅",
      text: "Created a new project",
      time: "10 minutes ago",
    },
    {
      icon: "📋",
      text: "Added 5 new tasks",
      time: "30 minutes ago",
    },
    {
      icon: "👥",
      text: "New member joined workspace",
      time: "2 hours ago",
    },
    {
      icon: "🚀",
      text: "Sprint completed",
      time: "Yesterday",
    },
  ];

  const progress = [
    { name: "TaskHub", value: 82 },
    { name: "CRM System", value: 67 },
    { name: "AI Assistant", value: 41 },
  ];

  return (
    <MainLayout title="Dashboard">
      {/* Welcome Section */}

      <section className="dashboard-welcome">
        <h1>
          Welcome back, <span>{user?.firstName || "User"} </span>
        </h1>

        <p>Here's an overview of your workspace today.</p>
      </section>

      {/* Statistics */}

      <section className="stats-grid">
        {stats.map((item) => (
          <div key={item.title} className="stat-card">
            <div className="stat-top">
              <div className={`stat-icon ${item.color}`}>{item.icon}</div>
              <ArrowUpRight size={18} className="stat-arrow" />
            </div>

            <h2 className="stat-value">{item.value}</h2>
            <p className="stat-label">{item.title}</p>
          </div>
        ))}
      </section>

      {/* Bottom Section */}

      <div className="dashboard-grid">
        {/* Recent Activity */}

        <div className="card">
          <div className="card-header">Recent Activity</div>

          <div className="activity-list">
            {activity.map((item) => (
              <div key={item.text} className="activity-item">
                <span className="activity-icon">{item.icon}</span>

                <div className="activity-content">
                  <p>{item.text}</p>
                  <small className="activity-time">{item.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress */}

        <div className="card">
          <div className="card-header">Project Progress</div>

          {progress.map((project) => (
            <div key={project.name} className="progress-item">
              <div className="progress-top">
                <span>{project.name}</span>
                <span>{project.value}%</span>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${project.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
