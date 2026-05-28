import React, { useState, useRef, useEffect } from "react";
import { Search, Bell, RefreshCw, Settings, ChevronRight, Sun, Wallet, FileText, Headphones, Building2, LogOut } from "lucide-react";

type Page = "stocks" | "mutualfunds" | "fno" | "bonds";

interface Props {
  activePage: Page;
  setActivePage: (p: Page) => void;
}

const GrowwLogo = () => (
  <img src="https://groww.in/groww-logo-270.png" alt="Groww" width="36" height="36" style={{ objectFit: 'contain', borderRadius: '50%' }} />
);

const menuItems = [
  { icon: Wallet, label: "₹0.00", sub: "Stocks, F&O balance" },
  { icon: FileText, label: "All Orders" },
  { icon: Building2, label: "Bank Details" },
  { icon: Headphones, label: "24 x 7 Customer Support" },
  { icon: FileText, label: "Reports" },
];

const GrowwHeader: React.FC<Props> = ({ activePage, setActivePage }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  /* Close on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="groww-header">
      <div className="groww-header-inner">
        {/* Logo */}
        <div className="groww-logo">
          <GrowwLogo />
          <span className="groww-wordmark">Groww</span>
        </div>

        {/* Main nav */}
        <nav className="groww-mainnav">
          <button className={`gnav-item ${activePage === "stocks" ? "active" : ""}`} onClick={() => setActivePage("stocks")}>
            Stocks
          </button>
          <button className={`gnav-item ${activePage === "fno" ? "active" : ""}`} onClick={() => setActivePage("fno")}>
            F&amp;O
          </button>
          <button className={`gnav-item ${activePage === "bonds" ? "active" : ""}`} onClick={() => setActivePage("bonds")}>
            Bonds
          </button>
          <button className={`gnav-item ${activePage === "mutualfunds" ? "active" : ""}`} onClick={() => setActivePage("mutualfunds")}>
            Mutual Funds
          </button>
        </nav>

        {/* Search */}
        <div className="groww-search">
          <Search size={15} color="#9e9e9e" />
          <input type="text" placeholder="Search Groww..." />
          <span className="groww-kbd">Ctrl+K</span>
        </div>

        {/* Right actions */}
        <div className="groww-header-right">
          <button className="gicon-btn terminal-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span>Terminal</span>
          </button>
          <button className="gicon-btn"><RefreshCw size={16} /></button>
          <button className="gicon-btn notif-btn">
            <Bell size={16} />
            <span className="notif-badge">3</span>
          </button>

          {/* Avatar + dropdown */}
          <div className="profile-wrap" ref={dropRef}>
            <button className="groww-avatar-btn" onClick={() => setProfileOpen(v => !v)}>
              <svg width="32" height="32" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="16" fill="#e05d26" />
                <text x="5" y="21" fontFamily="Inter,Arial" fontWeight="700" fontSize="11" fill="white">YSV</text>
              </svg>
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                {/* Header */}
                <div className="pd-header">
                  <div>
                    <div className="pd-name">Yash Santoshkumar Vaddi</div>
                    <div className="pd-email">yashvaddi@gmail.com</div>
                  </div>
                  <button className="pd-settings-btn"><Settings size={16} /></button>
                </div>

                {/* Menu items */}
                <div className="pd-menu">
                  {menuItems.map((item, i) => (
                    <button key={i} className="pd-item">
                      <div className="pd-item-left">
                        <item.icon size={16} color="#767676" />
                        <div>
                          <div className="pd-item-label">{item.label}</div>
                          {item.sub && <div className="pd-item-sub">{item.sub}</div>}
                        </div>
                      </div>
                      <ChevronRight size={14} color="#c0c0c0" />
                    </button>
                  ))}
                </div>

                {/* Footer */}
                <div className="pd-footer">
                  <button className="pd-theme-btn"><Sun size={15} /></button>
                  <button className="pd-logout-btn">
                    <LogOut size={13} />
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default GrowwHeader;
