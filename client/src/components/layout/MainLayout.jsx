import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({
  title,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  return (
    <div className="dashboard-layout">

      <Sidebar
        isOpen={sidebarOpen}
      />

      <main
        className={`main-content ${
          sidebarOpen ? "main-expanded" : "main-full"
        }`}
      >

        <Navbar
          title={title}
          onToggleSidebar={() =>
            setSidebarOpen(!sidebarOpen)
          }
        />

        <div className="page-content">
          {children}
        </div>

      </main>

    </div>
  );
}