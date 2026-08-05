import { useContext, useState } from "react";
import { Menu, LogOut, ChevronDown } from "lucide-react";

import AuthContext from "../../context/AuthContext";
import Avatar from "../common/Avatar";

const Navbar = ({ title, onToggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);

  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    setShowMenu(false);
    logout();
  };

  const displayName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`
    : user?.name || "Account";

  return (
    <header className="navbar">
      {/* Left */}
      <div className="navbar-left">
        <button
          onClick={onToggleSidebar}
          className="menu-toggle"
          aria-label="Toggle Sidebar"
        >
          <Menu size={22} />
        </button>

        <h1 className="navbar-title">{title}</h1>
      </div>

      {/* Right */}
      <div className="navbar-right">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="user-menu-btn"
        >
          <Avatar name={displayName} size="sm" />

          <div className="user-info">
            <span className="user-name">{displayName}</span>
            <span className="user-email">{user?.email}</span>
          </div>

          <ChevronDown
            size={16}
            className="text-gray-500"
            style={{
              transform: showMenu ? "rotate(180deg)" : "none",
              transition: "transform 0.2s",
            }}
          />
        </button>

        {showMenu && (
          <>
            <div
              className="user-menu-overlay"
              onClick={() => setShowMenu(false)}
            />

            <div className="user-dropdown">
              <div className="user-dropdown-header">
                <p>{displayName}</p>
                <span>{user?.email}</span>
              </div>

              <button onClick={handleLogout} className="logout-btn">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
