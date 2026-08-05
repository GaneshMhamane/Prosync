import { useEffect, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import toast from "react-hot-toast";

import {
  getDashboardReport,
  getTaskStatusReport,
  getProjectProgressReport,
  getRecentTasksReport,
} from "../services/report.service";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Reports() {

  const [dashboard, setDashboard] = useState(null);

  const [statusData, setStatusData] = useState([]);

  const [projectData, setProjectData] = useState([]);

  const [recentTasks, setRecentTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  const COLORS = [
    "#2563EB",
    "#22C55E",
    "#F59E0B",
    "#EF4444",
  ];

  // ================= LOAD REPORTS =================

  const loadReports = async () => {
    try {

      setLoading(true);

      const [
        dashboardRes,
        statusRes,
        projectRes,
        recentRes,
      ] = await Promise.all([
        getDashboardReport(),
        getTaskStatusReport(),
        getProjectProgressReport(),
        getRecentTasksReport(),
      ]);

      setDashboard(dashboardRes.report);

      setStatusData(statusRes.report);

      setProjectData(projectRes.report);

      setRecentTasks(recentRes.report);

    } catch (error) {

      console.error(error);

      toast.error("Unable to load reports");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  if (loading) {
    return (
      <MainLayout title="Reports">
        <div className="loading-container">
          <h2>Loading Reports...</h2>
        </div>
      </MainLayout>
    );
  }

  return (

    <MainLayout title="Reports & Analytics">

      {/* ================= HEADER ================= */}

      <section className="page-header">

        <div>

          <h1 className="page-title">
            📊 Reports & Analytics
          </h1>

          <p className="page-subtitle">
            Monitor project performance, task completion and overall workspace productivity.
          </p>

        </div>

      </section>

      {/* ================= OVERVIEW ================= */}

      <section className="stats-grid">

        <div className="stat-card">

          <h3>🏢 Workspaces</h3>

          <h1>{dashboard.totalWorkspaces}</h1>

        </div>

        <div className="stat-card">

          <h3>📁 Projects</h3>

          <h1>{dashboard.totalProjects}</h1>

        </div>

        <div className="stat-card">

          <h3>📋 Tasks</h3>

          <h1>{dashboard.totalTasks}</h1>

        </div>

        <div className="stat-card">

          <h3>🔥 High Priority</h3>

          <h1>{dashboard.highPriority}</h1>

        </div>

      </section>

      {/* ================= CHARTS ================= */}

      <div className="reports-grid">

        {/* Task Status */}

        <div className="chart-card">

          <h2>
            📈 Task Status Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <PieChart>

              <Pie
                data={statusData}
                dataKey="count"
                nameKey="_id"
                outerRadius={110}
                label
              >

                {statusData.map(
                  (entry, index) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* Project Progress */}

        <div className="chart-card">

          <h2>
            📊 Project Progress Overview
          </h2>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

            <BarChart
              data={projectData}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="project" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="progress"
                fill="#2563EB"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ================= TASK STATUS ================= */}

      <section className="stats-grid">

        <div className="stat-card">

          <h3>📝 Todo</h3>

          <h1>
            {dashboard.taskStatus.todo}
          </h1>

        </div>

        <div className="stat-card">

          <h3>🚀 In Progress</h3>

          <h1>
            {dashboard.taskStatus.inProgress}
          </h1>

        </div>

        <div className="stat-card">

          <h3>👀 Review</h3>

          <h1>
            {dashboard.taskStatus.review}
          </h1>

        </div>

        <div className="stat-card">

          <h3>✅ Completed</h3>

          <h1>
            {dashboard.taskStatus.done}
          </h1>

        </div>

      </section>

      {/* ================= SUMMARY ================= */}

      <div className="summary-card">

        <h2>
          📈 Performance Summary
        </h2>

        <p>
          • {dashboard.totalProjects} Active Projects
        </p>

        <p>
          • {dashboard.totalTasks} Total Tasks
        </p>

        <p>
          • {dashboard.highPriority} High Priority Tasks
        </p>

        <p>
          • {dashboard.taskStatus.done} Completed Tasks
        </p>

      </div>

      {/* ================= RECENT TASKS ================= */}
      <div className="card">

  <div className="card-header">

    <h2>
      🕒 Latest Activity
    </h2>

    <p>
      Recently created and updated tasks across your workspace.
    </p>

  </div>

  {recentTasks.length === 0 ? (

    <div className="empty-workspace">

      <div
        style={{
          fontSize: "70px",
        }}
      >
        📋
      </div>

      <h2>No Recent Tasks</h2>

      <p>
        Create tasks to see activity here.
      </p>

    </div>

  ) : (

    <div className="report-table">

      <table>

        <thead>

          <tr>

            <th>Task</th>

            <th>Project</th>

            <th>Assignee</th>

            <th>Status</th>

            <th>Priority</th>

          </tr>

        </thead>

        <tbody>

          {recentTasks.map((task) => (

            <tr key={task._id}>

              <td>

                <strong>
                  {task.title}
                </strong>

              </td>

              <td>

                {task.project?.name ||
                  "-"}

              </td>

              <td>

                {task.assignee
                  ? `${task.assignee.firstName} ${task.assignee.lastName}`
                  : "👤 Unassigned"}

              </td>

              <td>

                <span
                  className={`status-badge ${task.status
                    .replace(/\s+/g, "-")
                    .toLowerCase()}`}
                >

                  {task.status}

                </span>

              </td>

              <td>

                <span
                  className={`priority-badge ${task.priority.toLowerCase()}`}
                >

                  {task.priority}

                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )}

</div>

</MainLayout>

);

}