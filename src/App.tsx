import React, { useState } from "react";
import TickerTape from "./components/TickerTape";
import GrowwHeader from "./components/GrowwHeader";
import StocksPage from "./pages/Stocks";
import MutualFunds from "./pages/MutualFunds";
import GrowwFooter from "./components/GrowwFooter";
import "./App.css";

type Page = "stocks" | "mutualfunds" | "fno" | "bonds";

function App() {
  const [page, setPage] = useState<Page>("stocks");

  return (
    <div className="app-root">
      <GrowwHeader activePage={page} setActivePage={setPage} />
      <TickerTape />
      <div className="app-body">
        {page === "stocks" && <StocksPage />}
        {page === "mutualfunds" && <MutualFunds />}
        {page === "fno" && (
          <div style={{ padding: 48, textAlign: "center", color: "#767676" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
            <h3 style={{ fontSize: 20, fontWeight: 600, color: "#1e1e1e" }}>F&O coming soon</h3>
          </div>
        )}
        {page === "bonds" && (
          <div style={{ padding: 48, textAlign: "center", color: "#767676" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📜</div>
            <h3 style={{ fontSize: 20, fontWeight: 600, color: "#1e1e1e" }}>Bonds coming soon</h3>
          </div>
        )}
      </div>
      <GrowwFooter />
    </div>
  );
}

export default App;
