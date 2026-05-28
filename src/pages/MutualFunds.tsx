import React, { useState } from "react";
import { mutualFunds } from "../data/staticData";

const MutualFunds: React.FC = () => {
  const [tab, setTab] = useState<"holdings" | "explore">("holdings");

  const totalInvested = mutualFunds.reduce((a, f) => a + f.invested, 0);
  const totalCurrent = mutualFunds.reduce((a, f) => a + f.currentValue, 0);
  const totalReturns = totalCurrent - totalInvested;

  const exploreFunds = [
    { id: 4, name: "Parag Parikh Flexi Cap", category: "Flexi Cap", nav: 68.92, rating: 5, oneYR: 28.4, threeYR: 22.1, color: "#4f46e5" },
    { id: 5, name: "HDFC Mid-Cap Opportunities", category: "Mid Cap", nav: 134.5, rating: 4, oneYR: 31.2, threeYR: 25.8, color: "#0891b2" },
    { id: 6, name: "Kotak Emerging Equity", category: "Mid Cap", nav: 98.7, rating: 4, oneYR: 26.5, threeYR: 21.3, color: "#7c3aed" },
    { id: 7, name: "Nippon India Small Cap", category: "Small Cap", nav: 145.2, rating: 5, oneYR: 45.6, threeYR: 35.2, color: "#dc2626" },
    { id: 8, name: "UTI Nifty 50 Index Fund", category: "Index Fund", nav: 134.1, rating: 5, oneYR: 22.1, threeYR: 18.4, color: "#059669" },
    { id: 9, name: "Mirae Asset Emerging Bluechip", category: "Large & Mid", nav: 98.3, rating: 5, oneYR: 32.4, threeYR: 27.8, color: "#d97706" },
  ];

  return (
    <div className="mf-page">
      <div className="mf-header">
        <h2>Mutual Funds</h2>
        <div className="tabs">
          <button className={`tab ${tab === "holdings" ? "active" : ""}`} onClick={() => setTab("holdings")}>My Holdings</button>
          <button className={`tab ${tab === "explore" ? "active" : ""}`} onClick={() => setTab("explore")}>Explore Funds</button>
        </div>
      </div>

      {tab === "holdings" && (
        <>
          <div className="mf-summary-row">
            <div className="mf-sitem">
              <span className="mf-slabel">Current Value</span>
              <span className="mf-sval">₹{(totalCurrent / 1000).toFixed(1)}K</span>
            </div>
            <div className="mf-sitem">
              <span className="mf-slabel">Invested</span>
              <span className="mf-sval" style={{ color: "#454545" }}>₹{(totalInvested / 1000).toFixed(1)}K</span>
            </div>
            <div className="mf-sitem">
              <span className="mf-slabel">Total Returns</span>
              <span className={`mf-sval ${totalReturns >= 0 ? "pos-text" : "neg-text"}`}>
                {totalReturns >= 0 ? "+" : ""}₹{Math.abs(totalReturns).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {mutualFunds.map((f) => {
            const isPos = f.returns >= 0;
            return (
              <div key={f.id} className="mf-card">
                <div className="mf-card-top">
                  <div className="mf-icon">{f.name.charAt(0)}</div>
                  <div>
                    <div className="mf-card-name">{f.name}</div>
                    <div className="mf-card-cat">{f.category}</div>
                  </div>
                </div>
                <div className="mf-card-stats">
                  <div className="mf-stat"><span>NAV</span><strong>₹{f.nav}</strong></div>
                  <div className="mf-stat"><span>Invested</span><strong>₹{f.invested.toLocaleString("en-IN")}</strong></div>
                  <div className="mf-stat"><span>Current</span><strong>₹{f.currentValue.toLocaleString("en-IN")}</strong></div>
                  <div className="mf-stat"><span>Returns</span><strong className={isPos ? "pos-text" : "neg-text"}>{isPos ? "+" : ""}{f.returnsPercent}%</strong></div>
                  <div className="mf-stat"><span>XIRR</span><strong className={f.xirr >= 0 ? "pos-text" : "neg-text"}>{f.xirr >= 0 ? "+" : ""}{f.xirr}%</strong></div>
                </div>
                <div className="mf-progress">
                  <div className="mf-progress-fill" style={{ width: `${Math.min(100, Math.abs(f.returnsPercent) * 3)}%`, background: isPos ? "#00b386" : "#eb5757" }} />
                </div>
              </div>
            );
          })}
        </>
      )}

      {tab === "explore" && (
        <div className="explore-grid">
          {exploreFunds.map((f) => (
            <div key={f.id} className="explore-mf-card">
              <div className="exp-top">
                <div className="mf-icon" style={{ background: `linear-gradient(135deg, ${f.color}, ${f.color}88)` }}>{f.name.charAt(0)}</div>
                <div>
                  <div className="exp-name">{f.name}</div>
                  <div className="exp-cat">{f.category}</div>
                </div>
              </div>
              <div className="stars">{"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}</div>
              <div className="exp-stats">
                <div className="exp-stat"><span>1Y Returns</span><strong className="pos-text">+{f.oneYR}%</strong></div>
                <div className="exp-stat"><span>3Y Returns</span><strong className="pos-text">+{f.threeYR}%</strong></div>
                <div className="exp-stat"><span>NAV</span><strong>₹{f.nav}</strong></div>
              </div>
              <button className="invest-btn">Invest Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MutualFunds;
