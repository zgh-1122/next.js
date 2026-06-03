"use client";
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Visa<span>Sync</span> Global</h3>
          <p>Automated telemetry routers tracking worldwide authorization clearance pipelines securely.</p>
        </div>
        <div className="footer-links-group">
          <h4>System Shortcuts</h4>
          <Link href="/">Home Base</Link>
          <Link href="/visas">Visas Matrix</Link>
          <Link href="/stories">Clearance Registry</Link>
          <Link href="/journey">Our Trajectory</Link>
        </div>
        <div className="footer-meta">
          <h4>Operational Status</h4>
          <p>📡 All Core Systems Operational</p>
          <p>© 2026 VisaSync. Automated Data Node.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;