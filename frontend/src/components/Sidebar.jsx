import React, { useEffect, useState } from "react";
import "./Sidebar.css";

const menuItems = [
  { icon: "📋", label: "Profil Saya" },
  { icon: "📊", label: "Dashboard" },
  { icon: "📦", label: "Daftar Produk" },
  { icon: "📑", label: "Laporan" },
  { icon: "💬", label: "Pusat Bantuan" }
];

const Sidebar = ({ sidebarOpen, toggleSidebar }) => {
  const [username, setUsername] = useState("");

useEffect(() => {
  const storedNama = localStorage.getItem("nama");
  console.log("Stored nama di localStorage:", storedNama);  // debug
  if (storedNama) setUsername(storedNama);
}, []);


  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
      {/* Header */}
      {sidebarOpen && (
        <div className="sidebar-header">
          <h4>
            Halo,<br /> {username && username.trim() !== "" ? username : "(Username)"}
          </h4>
          <div className="points">Points: 0</div>
        </div>
      )}

      {/* Navigation */}
      <nav>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index} className={index === 0 ? "active" : ""}>
              <span className="menu-icon">{item.icon}</span>
              {sidebarOpen && <span className="menu-text">{item.label}</span>}
            </li>
          ))}
        </ul>
      </nav>

      {/* Toggle button */}
      <button className="toggle-btn" onClick={toggleSidebar}>
        <img
          src={sidebarOpen ? "/LeftSidebar.png" : "/RightSidebar.png"}
          alt={sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
          className="toggle-icon"
        />
      </button>
    </aside>

    
  );
};

export default Sidebar;
