import React from "react";
import { LayoutDashboard, TrendingUp, BarChart2, Briefcase, BookOpen, Settings } from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "stocks", label: "Stocks", icon: TrendingUp },
  { id: "mutualfunds", label: "Mutual Funds", icon: BarChart2 },
  { id: "portfolio", label: "Portfolio", icon: Briefcase },
  { id: "watchlist", label: "Watchlist", icon: BookOpen },
];

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => (
  <aside className="sidebar">
    <nav className="sidebar-nav">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item ${activePage === id ? "active" : ""}`}
          onClick={() => setActivePage(id)}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
    <div className="sidebar-bottom">
      <button className="nav-item"><Settings size={18} /><span>Settings</span></button>
      <div className="sidebar-user">
        <div className="user-avatar">RS</div>
        <div className="user-info">
          <span className="user-name">Rahul Sharma</span>
          <span className="user-email">rahul@email.com</span>
        </div>
      </div>
    </div>
  </aside>
);

export default Sidebar;
