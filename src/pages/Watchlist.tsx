import React, { useState } from "react";
import { Trash2, Plus } from "lucide-react";

const watchlistItems = [
  { id: 1, name: "Bajaj Finserv", symbol: "BAJAJFINSV", price: 1845.6, change: 32.4, changePercent: 1.79, high: 1856.0, low: 1820.0, volume: "2.3M", logo: "BF", color: "#1a73e8" },
  { id: 2, name: "HCL Technologies", symbol: "HCLTECH", price: 1523.4, change: -18.6, changePercent: -1.21, high: 1545.0, low: 1512.0, volume: "1.8M", logo: "HCL", color: "#007cc3" },
  { id: 3, name: "Kotak Mahindra Bank", symbol: "KOTAKBANK", price: 1892.3, change: 45.2, changePercent: 2.45, high: 1898.0, low: 1850.0, volume: "3.1M", logo: "KM", color: "#ef4444" },
  { id: 4, name: "Dr Reddys Lab", symbol: "DRREDDY", price: 6234.5, change: -123.4, changePercent: -1.94, high: 6380.0, low: 6210.0, volume: "0.8M", logo: "DR", color: "#10b981" },
  { id: 5, name: "Ultratech Cement", symbol: "ULTRACEMCO", price: 11245.0, change: 234.5, changePercent: 2.13, high: 11280.0, low: 11010.0, volume: "0.5M", logo: "UC", color: "#f59e0b" },
  { id: 6, name: "L&T", symbol: "LT", price: 3456.8, change: -67.2, changePercent: -1.91, high: 3525.0, low: 3440.0, volume: "1.2M", logo: "LT", color: "#6366f1" },
];

const Watchlist: React.FC = () => {
  const [items, setItems] = useState(watchlistItems);

  const remove = (id: number) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="watchlist-page">
      <div className="page-header">
        <h1>Watchlist</h1>
        <button className="add-btn">
          <Plus size={16} /> Add Stock
        </button>
      </div>

      <div className="watchlist-table">
        <div className="wl-header">
          <span>Stock</span>
          <span>LTP</span>
          <span>Change</span>
          <span>High</span>
          <span>Low</span>
          <span>Volume</span>
          <span>Action</span>
        </div>
        {items.map((item) => {
          const isPos = item.change >= 0;
          return (
            <div key={item.id} className="wl-row">
              <div className="wl-stock">
                <div className="wl-logo" style={{ background: item.color }}>{item.logo}</div>
                <div>
                  <div className="wl-sym">{item.symbol}</div>
                  <div className="wl-name">{item.name}</div>
                </div>
              </div>
              <span className="cell">₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
              <span className={`cell ${isPos ? "pos-text" : "neg-text"}`}>
                {isPos ? "+" : ""}{item.change.toFixed(2)} ({isPos ? "+" : ""}{item.changePercent.toFixed(2)}%)
              </span>
              <span className="cell">₹{item.high.toLocaleString("en-IN")}</span>
              <span className="cell">₹{item.low.toLocaleString("en-IN")}</span>
              <span className="cell">{item.volume}</span>
              <div className="cell wl-actions">
                <button className="btn-buy sm">BUY</button>
                <button className="btn-sell sm">SELL</button>
                <button className="icon-btn" onClick={() => remove(item.id)}><Trash2 size={13} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Watchlist;
