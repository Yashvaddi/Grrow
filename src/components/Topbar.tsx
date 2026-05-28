import React from "react";
import { Search, Bell, RefreshCw } from "lucide-react";

const Topbar: React.FC = () => (
  <header className="topbar">
    <div className="topbar-logo">
      <div className="logo-circle" />
      <span className="logo-wordmark">Gr<span>oww</span></span>
    </div>
    <div className="topbar-search">
      <Search size={15} />
      <input type="text" className="search-input" placeholder="Search Groww..." />
      <span className="search-shortcut">Ctrl+K</span>
    </div>
    <div className="topbar-right">
      <button className="topbar-btn"><RefreshCw size={17} /></button>
      <button className="topbar-btn">
        <Bell size={17} />
        <span className="notif-badge">3</span>
      </button>
      <div className="topbar-user">RS</div>
    </div>
  </header>
);

export default Topbar;
