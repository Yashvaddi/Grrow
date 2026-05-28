import React from "react";

const GrowwFooter: React.FC = () => (
  <footer className="groww-footer">
    <div className="footer-inner">
    <div className="footer-top">
      <div className="footer-brand">

        {/* Groww SVG logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <svg width="32" height="32" viewBox="0 0 34 34" fill="none">
            <circle cx="17" cy="17" r="17" fill="url(#fGrad)" />
            <defs>
              <linearGradient id="fGrad" x1="0" y1="0" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00d09c" />
                <stop offset="50%" stopColor="#4f7ef8" />
                <stop offset="100%" stopColor="#00d09c" />
              </linearGradient>
            </defs>
            <text x="7" y="23" fontFamily="Arial" fontWeight="800" fontSize="18" fill="white">G</text>
          </svg>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#1e1e1e", letterSpacing: "-0.5px" }}>Groww</span>
        </div>
        <address className="footer-address">
          Vaishnavi Tech Park, South Tower, 3rd Floor<br />
          Sarjapur Main Road, Bellandur<br />
          Bengaluru – 560103, Karnataka
        </address>
        <div className="footer-contact">
          <a href="mailto:support@groww.in">support@groww.in</a>
        </div>
        <div className="footer-social">
          <a href="https://twitter.com/growwapp" target="_blank" rel="noreferrer" aria-label="Twitter">𝕏</a>
          <a href="https://instagram.com/growwapp" target="_blank" rel="noreferrer" aria-label="Instagram">📸</a>
          <a href="https://facebook.com/growwapp" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
          <a href="https://linkedin.com/company/groww" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
        </div>
      </div>

      <div className="footer-cols">
        <div className="footer-col">
          <h5>GROWW</h5>
          <a href="#">About Us</a>
          <a href="#">Pricing</a>
          <a href="#">Blog</a>
          <a href="#">Media &amp; Press</a>
          <a href="#">Careers</a>
          <a href="#">Help &amp; Support</a>
          <a href="#">Trust &amp; Safety</a>
          <a href="#">Investor Relations</a>
        </div>
        <div className="footer-col">
          <h5>PRODUCTS</h5>
          <a href="#">Stocks</a>
          <a href="#">F&amp;O</a>
          <a href="#">MTF</a>
          <a href="#">ETF</a>
          <a href="#">IPO</a>
          <a href="#">Mutual Funds</a>
          <a href="#">Commodities</a>
          <a href="#">Groww Terminal</a>
        </div>
        <div className="footer-col">
          <h5>TOOLS</h5>
          <a href="#">915 Terminal</a>
          <a href="#">Stock Screens</a>
          <a href="#">Algo Trading</a>
          <a href="#">Groww Charts</a>
          <a href="#">Groww Digest</a>
          <a href="#">Demat Account</a>
          <a href="#">Groww AMC</a>
          <a href="#">PMS</a>
        </div>
        <div className="footer-col">
          <h5>DOWNLOAD APP</h5>
          <div className="app-badges">
            <a href="#" className="app-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.34.07 2.26.74 3.04.8 1.15-.21 2.25-.9 3.47-.77 1.47.18 2.57.8 3.28 2-.04.03-1.96 1.15-1.94 3.42.02 2.73 2.39 3.63 2.42 3.65-.03.07-.38 1.3-1.27 2.78zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
            <a href="#" className="app-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.37.2.8.2 1.19-.02l12.15-6.96-2.61-2.61-10.73 9.59zm-1.47-20.7C1.48 3.4 1.35 3.77 1.35 4.21v15.58c0 .44.13.81.36 1.09l.06.06 8.73-8.73v-.2L1.71 3.06zm18.89 9.22l-2.44-1.4-2.9 2.9 2.9 2.9 2.46-1.41c.7-.4.7-1.59-.02-1.99zM4.37.46L16.52 7.42l-2.61 2.61L3.18.44C3.57.22 4 .24 4.37.46z"/></svg>
              Google Play
            </a>
          </div>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <p>© 2016–2026 Groww. All rights reserved. Version: 7.6.6</p>
      <div className="footer-legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
        <a href="#">Grievance Policy</a>
        <a href="#">Disclaimer</a>
      </div>
    </div>

    <div className="footer-disclaimer">
      <p>
        <strong>Attention Investors:</strong> Prevent Unauthorized Transactions in your Trading/Demat Account. Update your mobile numbers/email IDs with your Stock Brokers/Depository Participant.
        Receive alerts on your registered mobile for all debit and other important transactions in your Trading/Demat Account directly from Exchange/NSDL/CDSL on the same day. 
        KYC is one time exercise while dealing in securities markets — once KYC is done through a SEBI registered intermediary (Broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.
      </p>
      <p style={{ marginTop: 8 }}>
        Groww Invest Tech Pvt. Ltd. (formerly known as Nextbillion Technology Pvt. Ltd.) — BSE Member | NSE Member | CDSL DP | SEBI Registered Investment Adviser | AMFI Registered Mutual Fund Distributor | CIN: U74900KA2016PTC09183
      </p>
    </div>
    </div>{/* /footer-inner */}
  </footer>
);

export default GrowwFooter;
