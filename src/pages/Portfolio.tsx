import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { stocks, portfolioSummary } from "../data/staticData";

const fmt = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(v);

type SortKey = "returns" | "marketprice" | "current";

const Portfolio: React.FC = () => {
  const [tab, setTab] = useState<"holdings" | "positions" | "orders">("holdings");
  const [sort, setSort] = useState<SortKey>("current");

  const sorted = [...stocks].sort((a, b) => {
    if (sort === "returns") return b.returnsPercent - a.returnsPercent;
    if (sort === "marketprice") return b.currentPrice - a.currentPrice;
    return b.currentValue - a.currentValue;
  });

  const isDayPos = portfolioSummary.oneDayChange >= 0;
  const isTotalPos = portfolioSummary.totalReturns >= 0;

  return (
    <div className="groww-page">
      {/* Section Tabs */}
      <div className="section-tabs">
        {(["holdings", "positions", "orders"] as const).map((t) => (
          <button key={t} className={`stab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === "holdings" && ` (${stocks.length})`}
          </button>
        ))}
      </div>

      {tab === "holdings" && (
        <div className="two-col">
          {/* LEFT COLUMN */}
          <div>
            {/* Summary Card */}
            <div className="summary-card">
              <div className="summary-top">
                <div>
                  <div className="summary-current-label">Current value</div>
                  <div className="summary-current-value">
                    {fmt(portfolioSummary.currentValue)}
                  </div>
                </div>
                <span className="invested-pill">
                  Invested: {fmt(portfolioSummary.totalInvestment)}
                </span>
              </div>
              <div className="summary-meta">
                <div className="smeta-item">
                  <span className="smeta-label">Invested Value</span>
                  <span className="smeta-val">{fmt(portfolioSummary.totalInvestment)}</span>
                </div>
                <div className="smeta-item">
                  <span className="smeta-label">1D Returns</span>
                  <span className={`smeta-val ${isDayPos ? "pos-text" : "neg-text"}`}>
                    {isDayPos ? "+" : ""}{fmt(portfolioSummary.oneDayChange)}{" "}
                    <span className="smeta-sub">({isDayPos ? "+" : ""}{portfolioSummary.oneDayChangePercent}%)</span>
                  </span>
                </div>
                <div className="smeta-item">
                  <span className="smeta-label">Total Returns</span>
                  <span className={`smeta-val ${isTotalPos ? "pos-text" : "neg-text"}`}>
                    {isTotalPos ? "+" : ""}{fmt(portfolioSummary.totalReturns)}{" "}
                    <span className="smeta-sub">({isTotalPos ? "+" : ""}{portfolioSummary.totalReturnsPercent}%)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Holdings Table */}
            <div className="holdings-card">
              <div className="holdings-table-header">
                <span>Company <ChevronDown size={11} style={{ display: "inline" }} /></span>
                <button className="sort-btn" onClick={() => setSort("marketprice")}>
                  Market price (1D%) <ChevronDown size={11} />
                </button>
                <button className="sort-btn" onClick={() => setSort("returns")}>
                  Returns (%) <ChevronDown size={11} />
                </button>
                <button className="sort-btn" onClick={() => setSort("current")}>
                  Current (Invested) <ChevronDown size={11} />
                </button>
              </div>

              {sorted.map((stock) => {
                const isPos = stock.returns >= 0;
                const isDayP = stock.dayChange >= 0;
                return (
                  <div key={stock.id} className="holding-row">
                    {/* Company */}
                    <div className="holding-company">
                      <div className="holding-logo" style={{ background: stock.color }}>{stock.logo}</div>
                      <div>
                        <div className="holding-name">{stock.name}</div>
                        <div className="holding-sym">
                          {stock.symbol} · {stock.quantity} shares
                        </div>
                      </div>
                    </div>

                    {/* Market price (1D%) */}
                    <div className="cell-right">
                      <div className="cell-primary">₹{stock.currentPrice.toFixed(2)}</div>
                      <div className={`cell-secondary ${isDayP ? "pos-text" : "neg-text"}`}>
                        {isDayP ? "+" : ""}{stock.dayChangePercent.toFixed(2)}%
                      </div>
                    </div>

                    {/* Returns % */}
                    <div className="cell-right">
                      <div className={isPos ? "cell-return-pos" : "cell-return-neg"}>
                        {isPos ? "+" : ""}₹{Math.abs(stock.returns).toLocaleString("en-IN")}
                      </div>
                      <div className={`cell-pct ${isPos ? "pos-text" : "neg-text"}`}>
                        {isPos ? "+" : ""}{stock.returnsPercent.toFixed(2)}%
                      </div>
                    </div>

                    {/* Current (Invested) */}
                    <div className="cell-right">
                      <div className="cell-primary">₹{stock.currentValue.toLocaleString("en-IN")}</div>
                      <div className="cell-secondary">₹{stock.invested.toLocaleString("en-IN")}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div>
            <div className="sidebar-card">
              <h4>Account Overview</h4>
              <div className="wallet-row">
                <span className="wallet-label">Available Balance</span>
                <span className="wallet-val">₹12,450.00</span>
              </div>
              <div className="wallet-row">
                <span className="wallet-label">Margin Used</span>
                <span className="wallet-val">₹0.00</span>
              </div>
              <div className="wallet-row">
                <span className="wallet-label">Open Orders</span>
                <span className="wallet-val">0</span>
              </div>
              <button className="add-funds-btn" style={{ marginTop: 12 }}>+ Add Funds</button>
            </div>

            <div className="sidebar-card">
              <h4>Quick Actions</h4>
              <button className="explore-btn">Explore Stocks</button>
            </div>

            <div className="movers-card">
              <div className="movers-header">
                <h4>Top Gainers Today</h4>
              </div>
              {[...stocks]
                .sort((a, b) => b.dayChangePercent - a.dayChangePercent)
                .slice(0, 4)
                .map((s) => (
                  <div key={s.id} className="mover-row">
                    <div className="mover-left">
                      <div className="mover-logo" style={{ background: s.color }}>{s.logo}</div>
                      <div>
                        <div className="mover-sym">{s.symbol}</div>
                        <div className="mover-ex">{s.exchange}</div>
                      </div>
                    </div>
                    <div className="mover-right">
                      <div className="mover-price">₹{s.currentPrice.toFixed(2)}</div>
                      <div className={`mover-chg ${s.dayChangePercent >= 0 ? "pos-text" : "neg-text"}`}>
                        {s.dayChangePercent >= 0 ? "+" : ""}{s.dayChangePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {tab !== "holdings" && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#767676" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
          <h3 style={{ fontSize: 18, fontWeight: 600, color: "#1e1e1e", marginBottom: 8 }}>
            No {tab} yet
          </h3>
          <p style={{ fontSize: 14 }}>Your {tab} will appear here once you start trading.</p>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
