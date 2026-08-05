import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderOpen,
  FolderKanban,
  CheckSquare,
  Columns3,
  Users,
  BarChart3,
  Settings,
  UserCircle,
  BriefcaseBusiness,
} from "lucide-react";

const Sidebar = ({ isOpen = true }) => {
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Workspaces",
      icon: FolderOpen,
      path: "/workspaces",
    },
    {
      title: "Projects",
      icon: FolderKanban,
      path: "/projects",
    },
    {
      title: "Tasks",
      icon: CheckSquare,
      path: "/tasks",
    },
    {
      title: "Kanban",
      icon: Columns3,
      path: "/kanban",
    },
    {
      title: "Team",
      icon: Users,
      path: "/team",
    },
    {
      title: "Reports",
      icon: BarChart3,
      path: "/reports",
    },
  ];

  return (
    <aside
      className={`sidebar ${
        isOpen
          ? "sidebar-open"
          : "sidebar-close"
      }`}
    >
      {/* Logo */}

      <div className="sidebar-logo">

        <div className="logo-icon">

          <BriefcaseBusiness size={24} />

        </div>

        {isOpen && (
          <div>
            <h2>TaskHub</h2>

            <p>Project Manager</p>
          </div>
        )}

      </div>

      {/* Menu */}

      <nav className="sidebar-menu">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <Icon size={20} />

              {isOpen && (
                <span>
                  {item.title}
                </span>
              )}
            </NavLink>
          );
        })}

      </nav>

      {/* Bottom */}

      <div className="sidebar-bottom">

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `sidebar-link ${
              isActive ? "active" : ""
            }`
          }
        >
          <UserCircle size={20} />

          {isOpen && (
            <span>Profile</span>
          )}

        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-link ${
              isActive ? "active" : ""
            }`
          }
        >
          <Settings size={20} />

          {isOpen && (
            <span>Settings</span>
          )}

        </NavLink>

      </div>

    </aside>
  );
};

export default Sidebar;