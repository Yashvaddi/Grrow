import React, { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { portfolioSummary, stocks, portfolioChartData, recentTransactions } from "../data/staticData";

const Dashboard: React.FC = () => {
  const [tf, setTf] = useState("6M");
  const tfs = ["1D", "1W", "1M", "3M", "6M", "1Y", "ALL"];

  const isDayPos = portfolioSummary.oneDayChange >= 0;
  const isTotalPos = portfolioSummary.totalReturns >= 0;

  return (
    <div className="dashboard-page">
      <div className="dash-grid">
        {/* LEFT */}
        <div>
          {/* Summary */}
          <div className="dash-summary">
            <div className="dash-summary-top">
              <div>
                <div className="current-val-label">Current value</div>
                <div className="current-val">₹4,87,000.00</div>
                <div className={`current-val-change ${isDayPos ? "pos-text" : "neg-text"}`}>
                  {isDayPos ? "▲" : "▼"} ₹{Math.abs(portfolioSummary.oneDayChange).toLocaleString("en-IN")} ({isDayPos ? "+" : ""}{portfolioSummary.oneDayChangePercent}%) Today
                </div>
              </div>
            </div>
            <div className="dash-metrics">
              <div className="dash-metric">
                <div className="dm-label">Invested</div>
                <div className="dm-val">₹4,98,543</div>
                <div className="dm-sub">Across {stocks.length} stocks</div>
              </div>
              <div className="dash-metric">
                <div className="dm-label">1D Returns</div>
                <div className={`dm-val ${isDayPos ? "pos-text" : "neg-text"}`}>
                  {isDayPos ? "+" : ""}₹{Math.abs(portfolioSummary.oneDayChange).toLocaleString("en-IN")}
                </div>
                <div className="dm-sub">{isDayPos ? "+" : ""}{portfolioSummary.oneDayChangePercent}%</div>
              </div>
              <div className="dash-metric">
                <div className="dm-label">Total Returns</div>
                <div className={`dm-val ${isTotalPos ? "pos-text" : "neg-text"}`}>
                  {isTotalPos ? "+" : ""}₹{Math.abs(portfolioSummary.totalReturns).toLocaleString("en-IN")}
                </div>
                <div className="dm-sub">{isTotalPos ? "+" : ""}{portfolioSummary.totalReturnsPercent}%</div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <span className="chart-title">Portfolio Performance</span>
              <div className="tf-tabs">
                {tfs.map((t) => (
                  <button key={t} className={`tf-btn ${tf === t ? "active" : ""}`} onClick={() => setTf(t)}>{t}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={portfolioChartData}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d09c" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#00d09c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9e9e9e" }} />
                <YAxis tick={{ fontSize: 10, fill: "#9e9e9e" }} tickFormatter={(v) => `${(v / 100000).toFixed(1)}L`} />
                <Tooltip
                  contentStyle={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: any) => [`₹${v.toLocaleString("en-IN")}`, "Value"]}
                />
                <Area type="monotone" dataKey="value" stroke="#00b386" strokeWidth={2} fill="url(#grad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Holdings snapshot */}
          <div className="holdings-card" style={{ marginTop: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid var(--border)" }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Holdings</span>
              <span style={{ fontSize: 13, color: "var(--accent-dark)", cursor: "pointer", fontWeight: 500 }}>See All →</span>
            </div>
            <div className="holdings-table-header">
              <span>Company</span>
              <span>Market price (1D%)</span>
              <span>Returns (%)</span>
              <span>Current (Invested)</span>
            </div>
            {stocks.slice(0, 5).map((stock) => {
              const isPos = stock.returns >= 0;
              const isDayP = stock.dayChange >= 0;
              return (
                <div key={stock.id} className="holding-row">
                  <div className="holding-company">
                    <div className="holding-logo" style={{ background: stock.color }}>{stock.logo}</div>
                    <div>
                      <div className="holding-name">{stock.name}</div>
                      <div className="holding-sym">{stock.symbol} · {stock.quantity} qty</div>
                    </div>
                  </div>
                  <div className="cell-right">
                    <div className="cell-primary">₹{stock.currentPrice.toFixed(2)}</div>
                    <div className={`cell-secondary ${isDayP ? "pos-text" : "neg-text"}`}>{isDayP ? "+" : ""}{stock.dayChangePercent.toFixed(2)}%</div>
                  </div>
                  <div className="cell-right">
                    <div className={isPos ? "cell-return-pos" : "cell-return-neg"}>{isPos ? "+" : ""}₹{Math.abs(stock.returns).toLocaleString("en-IN")}</div>
                    <div className={`cell-pct ${isPos ? "pos-text" : "neg-text"}`}>{isPos ? "+" : ""}{stock.returnsPercent.toFixed(2)}%</div>
                  </div>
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
            <div className="wallet-row"><span className="wallet-label">Available Balance</span><span className="wallet-val">₹12,450.00</span></div>
            <div className="wallet-row"><span className="wallet-label">Margin Available</span><span className="wallet-val">₹0.00</span></div>
            <div className="wallet-row"><span className="wallet-label">Withdrawable</span><span className="wallet-val">₹12,450.00</span></div>
            <button className="add-funds-btn" style={{ marginTop: 12 }}>+ Add Funds</button>
          </div>

          <div className="movers-card">
            <div className="movers-header"><h4>Top Gainers</h4></div>
            {[...stocks].sort((a, b) => b.dayChangePercent - a.dayChangePercent).slice(0, 4).map((s) => (
              <div key={s.id} className="mover-row">
                <div className="mover-left">
                  <div className="mover-logo" style={{ background: s.color }}>{s.logo}</div>
                  <div><div className="mover-sym">{s.symbol}</div><div className="mover-ex">{s.sector}</div></div>
                </div>
                <div className="mover-right">
                  <div className="mover-price">₹{s.currentPrice.toFixed(2)}</div>
                  <div className="mover-chg pos-text">+{s.dayChangePercent.toFixed(2)}%</div>
                </div>
              </div>
            ))}
          </div>

          <div className="movers-card">
            <div className="movers-header"><h4>Top Losers</h4></div>
            {[...stocks].sort((a, b) => a.dayChangePercent - b.dayChangePercent).slice(0, 3).map((s) => (
              <div key={s.id} className="mover-row">
                <div className="mover-left">
                  <div className="mover-logo" style={{ background: s.color }}>{s.logo}</div>
                  <div><div className="mover-sym">{s.symbol}</div><div className="mover-ex">{s.sector}</div></div>
                </div>
                <div className="mover-right">
                  <div className="mover-price">₹{s.currentPrice.toFixed(2)}</div>
                  <div className="mover-chg neg-text">{s.dayChangePercent.toFixed(2)}%</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent */}
          <div className="sidebar-card">
            <h4>Recent Transactions</h4>
            {recentTransactions.slice(0, 4).map((tx) => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, background: tx.type === "BUY" ? "rgba(0,208,156,0.12)" : "rgba(235,87,87,0.1)", color: tx.type === "BUY" ? "var(--accent-dark)" : "var(--red)", marginRight: 6 }}>{tx.type}</span>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{tx.stock}</span>
                  <div style={{ fontSize: 10, color: "var(--text4)", marginTop: 2 }}>{tx.date}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>₹{tx.price.toLocaleString("en-IN")}</div>
                  <div style={{ fontSize: 10, color: "var(--text4)" }}>{tx.qty} shares</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
