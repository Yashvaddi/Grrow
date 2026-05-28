import React, { useState } from "react";
import { Search, ChevronDown, Plus } from "lucide-react";
import { stocks, portfolioSummary } from "../data/staticData";


/* ── Extra explore stocks (not in portfolio) ── */
const exploreStocks = [
  { id: 101, name: "Bajaj Finance", symbol: "BAJFINANCE", exchange: "NSE", sector: "Finance", currentPrice: 7234.8, dayChange: 156.3, dayChangePercent: 2.21, logo: "BF", logoUrl: "https://images.5paisa.com/MarketIcons/BAJFINANCE.png", color: "#1a73e8", mktCap: "4.48L Cr" },
  { id: 102, name: "Maruti Suzuki", symbol: "MARUTI", exchange: "NSE", sector: "Auto", currentPrice: 12845.0, dayChange: -234.5, dayChangePercent: -1.79, logo: "MS", logoUrl: "https://images.5paisa.com/MarketIcons/MARUTI.png", color: "#e31837", mktCap: "3.88L Cr" },
  { id: 103, name: "Tata Motors", symbol: "TATAMOTORS", exchange: "NSE", sector: "Auto", currentPrice: 987.35, dayChange: 23.7, dayChangePercent: 2.46, logo: "TM", logoUrl: "https://images.5paisa.com/MarketIcons/TATAMOTORS.png", color: "#0066cc", mktCap: "3.63L Cr" },
  { id: 104, name: "Axis Bank", symbol: "AXISBANK", exchange: "NSE", sector: "Banking", currentPrice: 1234.5, dayChange: 15.2, dayChangePercent: 1.25, logo: "AX", logoUrl: "https://images.5paisa.com/MarketIcons/AXISBANK.png", color: "#970000", mktCap: "3.79L Cr" },
  { id: 105, name: "Kotak Mahindra Bank", symbol: "KOTAKBANK", exchange: "NSE", sector: "Banking", currentPrice: 1892.3, dayChange: 45.2, dayChangePercent: 2.45, logo: "KM", logoUrl: "https://images.5paisa.com/MarketIcons/KOTAKBANK.png", color: "#ef4444", mktCap: "3.76L Cr" },
  { id: 106, name: "HCL Technologies", symbol: "HCLTECH", exchange: "NSE", sector: "IT", currentPrice: 1523.4, dayChange: -18.6, dayChangePercent: -1.21, logo: "HC", logoUrl: "https://images.5paisa.com/MarketIcons/HCLTECH.png", color: "#007cc3", mktCap: "4.13L Cr" },
  { id: 107, name: "L&T", symbol: "LT", exchange: "NSE", sector: "Infrastructure", currentPrice: 3456.8, dayChange: -67.2, dayChangePercent: -1.91, logo: "LT", logoUrl: "https://images.5paisa.com/MarketIcons/LT.png", color: "#6366f1", mktCap: "4.75L Cr" },
  { id: 108, name: "Sun Pharma", symbol: "SUNPHARMA", exchange: "NSE", sector: "Pharma", currentPrice: 1678.9, dayChange: 22.4, dayChangePercent: 1.35, logo: "SP", logoUrl: "https://images.5paisa.com/MarketIcons/SUNPHARMA.png", color: "#f59e0b", mktCap: "4.01L Cr" },
  { id: 109, name: "Ultratech Cement", symbol: "ULTRACEMCO", exchange: "NSE", sector: "Cement", currentPrice: 11245.0, dayChange: 234.5, dayChangePercent: 2.13, logo: "UC", logoUrl: "https://images.5paisa.com/MarketIcons/ULTRACEMCO.png", color: "#8b5cf6", mktCap: "3.24L Cr" },
  { id: 110, name: "Bajaj Finserv", symbol: "BAJAJFINSV", exchange: "NSE", sector: "Finance", currentPrice: 1845.6, dayChange: 32.4, dayChangePercent: 1.79, logo: "BS", logoUrl: "https://images.5paisa.com/MarketIcons/BAJAJFINSV.png", color: "#0891b2", mktCap: "2.94L Cr" },
];

const allExplore = [
  ...stocks.map(s => ({ ...s, mktCap: `${(s.currentPrice * s.quantity * 100 / 1e7).toFixed(1)}L Cr` })),
  ...exploreStocks,
];

const watchlistItems = [
  { id: 1, name: "Nifty 50", sym: "NIFTY", price: "24,862.65", chg: "+98.30", chgP: "+0.40%", pos: true, logoUrl: "https://images.5paisa.com/MarketIcons/NIFTY50.png" },
  { id: 2, name: "Sensex", sym: "SENSEX", price: "82,133.12", chg: "+312.45", chgP: "+0.38%", pos: true, logoUrl: "https://images.5paisa.com/MarketIcons/SENSEX.png" },
  { id: 3, name: "Bank Nifty", sym: "BANKNIFTY", price: "55,104.35", chg: "+11.45", chgP: "+0.02%", pos: true, logoUrl: "https://images.5paisa.com/MarketIcons/BANKNIFTY.png" },
  { id: 4, name: "Reliance", sym: "RELIANCE", price: "2,923.45", chg: "+12.30", chgP: "+0.42%", pos: true, logoUrl: "https://images.5paisa.com/MarketIcons/RELIANCE.png" },
  { id: 5, name: "TCS", sym: "TCS", price: "3,712.60", chg: "-45.20", chgP: "-1.20%", pos: false, logoUrl: "https://images.5paisa.com/MarketIcons/TCS.png" },
  { id: 6, name: "HDFC Bank", sym: "HDFCBANK", price: "1,589.30", chg: "+8.15", chgP: "+0.52%", pos: true, logoUrl: "https://images.5paisa.com/MarketIcons/HDFCBANK.png" },
];

type Tab = "explore" | "holdings" | "positions" | "orders" | "watchlist";
type SortKey = "marketprice" | "returns" | "current";
type Filter = "Top Gainers" | "Top Losers" | "52W High" | "52W Low" | "Most Traded" | null;

const sectors = ["All", "Banking", "IT", "Energy", "Finance", "Auto", "FMCG", "Pharma", "Cement", "Infrastructure"];

const StocksPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>("explore");
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All");
  const [filter, setFilter] = useState<Filter>(null);
  const [sort, setSort] = useState<SortKey>("current");

  /* ── Explore filtering ── */
  const filtered = allExplore.filter((s) => {
    const ms = search.toLowerCase();
    const matchSearch = !ms || s.name.toLowerCase().includes(ms) || s.symbol.toLowerCase().includes(ms);
    const matchSector = sector === "All" || s.sector === sector;
    const matchFilter =
      filter === "Top Gainers" ? s.dayChangePercent > 0 :
      filter === "Top Losers" ? s.dayChangePercent < 0 : true;
    return matchSearch && matchSector && matchFilter;
  });

  /* ── Holdings sorting ── */
  const sortedHoldings = [...stocks].sort((a, b) =>
    sort === "returns" ? b.returnsPercent - a.returnsPercent :
    sort === "marketprice" ? b.currentPrice - a.currentPrice :
    b.currentValue - a.currentValue
  );

  const isDayPos = portfolioSummary.oneDayChange >= 0;
  const isTotalPos = portfolioSummary.totalReturns >= 0;

  return (
    <div className="groww-stocks-page">
      {/* Sub-tabs */}
      <div className="stocks-subtabs-wrapper">
        <div className="stocks-subtabs">
          {(["explore", "holdings", "positions", "orders", "watchlist"] as Tab[]).map((t) => (
            <button
              key={t}
              className={`subtab ${tab === t ? "active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
              {t === "holdings" ? ` (${stocks.length})` : ""}
            </button>
          ))}
        </div>
      </div>

      {/* ── EXPLORE TAB ── */}
      {tab === "explore" && (
        <div className="stocks-body">
          <div className="stocks-layout">
            {/* LEFT */}
          <div className="stocks-main">
            <div className="explore-searchbar">
              <Search size={16} color="#9e9e9e" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stocks by name or symbol..."
              />
            </div>

            {/* Filter chips */}
            <div className="filter-chips-row">
              {(["Top Gainers", "Top Losers", "52W High", "52W Low", "Most Traded"] as Filter[]).map((f) => (
                <button
                  key={f!}
                  className={`chip ${filter === f ? "chip-active" : ""}`}
                  onClick={() => setFilter(filter === f ? null : f)}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Sector chips */}
            <div className="filter-chips-row">
              {sectors.map((s) => (
                <button
                  key={s}
                  className={`chip ${sector === s ? "chip-active" : ""}`}
                  onClick={() => setSector(s)}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Stocks list */}
            <div className="stocks-list-table">
              <div className="slt-header">
                <span>Company <ChevronDown size={11} style={{ display: "inline", verticalAlign: "middle" }} /></span>
                <span>Market Cap</span>
                <span>1D Change</span>
                <span>LTP</span>
              </div>
              {filtered.map((s) => {
                const isPos = s.dayChangePercent >= 0;
                return (
                  <div key={s.id} className="slt-row">
                    <div className="slt-company">
                      <div className="slt-logo" style={{ background: (s as any).logoUrl ? 'transparent' : s.color, overflow: 'hidden' }}>
                        {(s as any).logoUrl ? <img src={(s as any).logoUrl} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : s.logo}
                      </div>
                      <div>
                        <div className="slt-name">{s.name}</div>
                        <div className="slt-sym">{s.symbol} · {s.exchange}</div>
                      </div>
                    </div>
                    <div className="slt-right">
                      <div className="slt-val">{(s as any).mktCap || "--"}</div>
                    </div>
                    <div className="slt-right">
                      <div className={`slt-chg ${isPos ? "pos-text" : "neg-text"}`}>
                        {isPos ? "+" : ""}{s.dayChangePercent.toFixed(2)}%
                      </div>
                      <div className={`slt-chg-abs ${isPos ? "pos-text" : "neg-text"}`}>
                        {isPos ? "+" : ""}₹{Math.abs(s.dayChange).toFixed(2)}
                      </div>
                    </div>
                    <div className="slt-right slt-buy-col">
                      <div className={`slt-price ${isPos ? "pos-text" : "neg-text"}`}>₹{s.currentPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</div>
                      <button className="buy-pill">BUY</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="stocks-sidebar">
            <div className="sidebar-wl">
              <div className="sidebar-wl-header">My Watchlist</div>
              {watchlistItems.map((w) => (
                <div key={w.id} className="wl-row">
                  <div>
                    <div className="wl-name">{w.name}</div>
                    <div className="wl-sym">{w.sym}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className={`wl-price ${w.pos ? "pos-text" : "neg-text"}`}>{w.price}</div>
                    <div className={`wl-chg ${w.pos ? "pos-text" : "neg-text"}`}>{w.chg} ({w.chgP})</div>
                  </div>
                </div>
              ))}
              <button className="add-wl-btn"><Plus size={13} /> Add stock</button>
            </div>

            <div className="sidebar-market">
              <div className="sidebar-market-title">Market Overview</div>
              {[
                { label: "NIFTY 50", val: "24,862.65", chg: "+0.40%", pos: true },
                { label: "SENSEX", val: "82,133.12", chg: "+0.38%", pos: true },
                { label: "NIFTY BANK", val: "55,104.35", chg: "+0.02%", pos: true },
                { label: "NIFTY IT", val: "38,245.10", chg: "-0.55%", pos: false },
                { label: "NIFTY MID", val: "52,345.80", chg: "+0.61%", pos: true },
              ].map((m) => (
                <div key={m.label} className="market-row">
                  <span className="market-label">{m.label}</span>
                  <div style={{ textAlign: "right" }}>
                    <div className={`market-val ${m.pos ? "pos-text" : "neg-text"}`}>{m.val}</div>
                    <div className={`market-chg ${m.pos ? "pos-text" : "neg-text"}`}>{m.chg}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* ── HOLDINGS TAB ── */}
      {tab === "holdings" && (
        <div className="stocks-body">
          <div className="stocks-layout">
            {/* LEFT */}
          <div className="stocks-main">
            {/* Summary card */}
            <div className="holdings-summary-card">
              <div className="hsc-top">
                <div>
                  <div className="hsc-label">Current value</div>
                  <div className="hsc-value">₹{portfolioSummary.currentValue.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
                <span className="hsc-invested-pill">Invested ₹{portfolioSummary.totalInvestment.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="hsc-metrics">
                <div className="hsc-metric">
                  <div className="hsc-mlabel">Invested value</div>
                  <div className="hsc-mval">₹{portfolioSummary.totalInvestment.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
                <div className="hsc-metric">
                  <div className="hsc-mlabel">1D returns</div>
                  <div className={`hsc-mval ${isDayPos ? "pos-text" : "neg-text"}`}>
                    {isDayPos ? "+" : "-"}₹{Math.abs(portfolioSummary.oneDayChange).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    <span className="hsc-pct">&nbsp;({isDayPos ? "+" : "-"}{Math.abs(portfolioSummary.oneDayChangePercent).toFixed(2)}%)</span>
                  </div>
                </div>
                <div className="hsc-metric">
                  <div className="hsc-mlabel">Total returns</div>
                  <div className={`hsc-mval ${isTotalPos ? "pos-text" : "neg-text"}`}>
                    {isTotalPos ? "+" : "-"}₹{Math.abs(portfolioSummary.totalReturns).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    <span className="hsc-pct">&nbsp;({isTotalPos ? "+" : "-"}{Math.abs(portfolioSummary.totalReturnsPercent).toFixed(2)}%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Holdings table */}
            <div className="holdings-table-card">
              <div className="htc-header">
                <span>Company <ChevronDown size={11} style={{ display: "inline", verticalAlign: "middle" }} /></span>
                <button className={`sort-col ${sort === "marketprice" ? "sort-active" : ""}`} onClick={() => setSort("marketprice")}>
                  Market price (1D%) <ChevronDown size={11} />
                </button>
                <button className={`sort-col ${sort === "returns" ? "sort-active" : ""}`} onClick={() => setSort("returns")}>
                  Returns (%) <ChevronDown size={11} />
                </button>
                <button className={`sort-col ${sort === "current" ? "sort-active" : ""}`} onClick={() => setSort("current")}>
                  Current (Invested) <ChevronDown size={11} />
                </button>
              </div>

              {sortedHoldings.map((s) => {
                const isPos = s.returns >= 0;
                const isDayP = s.dayChange >= 0;
                return (
                  <div key={s.id} className="htc-row">
                    {/* Company */}
                    <div className="htc-company">
                      <div className="htc-logo" style={{ background: (s as any).logoUrl ? 'transparent' : s.color, overflow: 'hidden' }}>
                        {(s as any).logoUrl ? <img src={(s as any).logoUrl} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : s.logo}
                      </div>
                      <div>
                        <div className="htc-name">{s.name}</div>
                        <div className="htc-sym">{s.symbol} · {s.quantity} qty · Avg ₹{s.avgPrice}</div>
                      </div>
                    </div>

                    {/* Market price */}
                    <div className="htc-cell">
                      <div className={`htc-primary ${isDayP ? "pos-text" : "neg-text"}`}>₹{s.currentPrice.toFixed(2)}</div>
                      <div className={`htc-secondary ${isDayP ? "pos-text" : "neg-text"}`}>
                        {isDayP ? "+" : ""}{s.dayChangePercent.toFixed(2)}%
                      </div>
                    </div>

                    {/* Returns */}
                    <div className="htc-cell">
                      <div className={isPos ? "pos-text htc-primary" : "neg-text htc-primary"}>
                        {isPos ? "+" : ""}₹{Math.abs(s.returns).toLocaleString("en-IN")}
                      </div>
                      <div className={`htc-secondary ${isPos ? "pos-text" : "neg-text"}`}>
                        {isPos ? "+" : ""}{s.returnsPercent.toFixed(2)}%
                      </div>
                    </div>

                    {/* Current (Invested) */}
                    <div className="htc-cell">
                      <div className="htc-primary">₹{s.currentValue.toLocaleString("en-IN")}</div>
                      <div className="htc-secondary">₹{s.invested.toLocaleString("en-IN")}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Track external stocks card */}
            <div className="track-external-card">
              <div>
                <div className="track-title">Track external stocks</div>
                <div className="track-sub">Easily import your stocks from other platforms to Groww. Track, manage, and invest, all in one app</div>
              </div>
              <button className="track-btn">Track</button>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="stocks-sidebar">
            <div className="sidebar-invest-card">
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13, color: "#767676", marginBottom: 4 }}>Available to invest</div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>₹0.00</div>
              </div>
              <button className="add-funds-pill">+ Add Funds</button>
            </div>

            <div className="sidebar-explore-card">
              <div className="sidebar-explore-img">🚀</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#454545", textAlign: "center", marginBottom: 16 }}>
                Your investing journey begins here
              </div>
              <button className="explore-stocks-btn">Explore stocks</button>
            </div>

            <div className="sidebar-wl" style={{ marginTop: 16 }}>
              <div className="sidebar-wl-header">My Watchlist</div>
              {watchlistItems.slice(0, 4).map((w) => (
                <div key={w.id} className="wl-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="slt-logo" style={{ width: 28, height: 28, background: w.logoUrl ? '#f5f5f5' : '#1a73e8', overflow: 'hidden', flexShrink: 0 }}>
                      {w.logoUrl ? <img src={w.logoUrl} alt={w.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : w.sym.slice(0,2)}
                    </div>
                    <div>
                      <div className="wl-name">{w.name}</div>
                      <div className="wl-sym">{w.sym}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className={`wl-price ${w.pos ? "pos-text" : "neg-text"}`}>{w.price}</div>
                    <div className={`wl-chg ${w.pos ? "pos-text" : "neg-text"}`}>{w.chg}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* ── EMPTY STATE TABS ── */}
      {(tab === "positions" || tab === "orders") && (
        <div className="empty-tab">
          <div className="empty-icon">📋</div>
          <h3>No {tab} yet</h3>
          <p>Your {tab} will appear here once you start trading.</p>
        </div>
      )}

      {tab === "watchlist" && (
        <div className="stocks-body">
          <div className="stocks-layout">
            <div className="stocks-main">
            <div className="holdings-table-card">
              <div className="htc-header" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr" }}>
                <span>Stock</span>
                <span>LTP</span>
                <span>1D Change</span>
                <span>High</span>
                <span>Low</span>
              </div>
              {watchlistItems.map((w) => (
                <div key={w.id} className="htc-row" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr" }}>
                  <div className="htc-company">
                    <div className="htc-logo" style={{ background: w.logoUrl ? 'transparent' : "#1a73e8", overflow: 'hidden' }}>
                      {w.logoUrl ? <img src={w.logoUrl} alt={w.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : w.sym.slice(0, 2)}
                    </div>
                    <div>
                      <div className="htc-name">{w.name}</div>
                      <div className="htc-sym">{w.sym} · NSE</div>
                    </div>
                  </div>
                  <div className={`htc-cell htc-primary ${w.pos ? "pos-text" : "neg-text"}`}>{w.price}</div>
                  <div className={`htc-cell ${w.pos ? "pos-text" : "neg-text"}`}>
                    <div className="htc-primary">{w.chg}</div>
                    <div className="htc-secondary">{w.chgP}</div>
                  </div>
                  <div className="htc-cell htc-primary">--</div>
                  <div className="htc-cell htc-primary">--</div>
                </div>
              ))}
            </div>
          </div>
            <div className="stocks-sidebar" />
          </div>
        </div>
      )}
    </div>
  );
};

export default StocksPage;
