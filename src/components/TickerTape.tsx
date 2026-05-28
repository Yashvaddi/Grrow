import React, { useEffect, useState } from "react";
import { tickerData } from "../data/staticData";

const TickerTape: React.FC = () => {
  const [prices, setPrices] = useState(tickerData);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((item) => {
          const raw = parseFloat(item.price.replace(/,/g, ""));
          const delta = (Math.random() - 0.5) * 0.6;
          const newPrice = raw + delta;
          const rawChange = parseFloat(item.change.replace(/,/g, ""));
          const newChange = rawChange + delta;
          const isPos = newChange >= 0;
          const pct = ((newChange / (raw - rawChange)) * 100).toFixed(2);
          return {
            ...item,
            price: newPrice.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            change: `${isPos ? "+" : ""}${newChange.toFixed(2)}`,
            changePercent: `${isPos ? "+" : ""}${pct}%`,
          };
        })
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const doubled = [...prices, ...prices];

  return (
    <div className="ticker-tape">
      <div className="ticker-inner">
        {doubled.map((item, idx) => {
          const isPositive = item.change.startsWith("+");
          return (
            <span key={idx} className="ticker-item">
              <span className="ticker-symbol">{item.symbol}</span>
              <span className={`ticker-price ${isPositive ? "pos-text" : "neg-text"}`}>{item.price}</span>
              <span className={`ticker-change ${isPositive ? "pos-text" : "neg-text"}`}>
                {item.change} ({item.changePercent})
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default TickerTape;
