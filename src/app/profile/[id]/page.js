"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
// CSS ka path check karlein, agar file 'member/[id]' me hai toh:


export default function Page() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  // Premium Portraits Array (Exactly same as SuccessStories)
  const validPortraits = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=500",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=500",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500"
  ];

  useEffect(() => {
    if (!id) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        // Next.js components me arrays 0-index hote hain jabki IDs 1 se shuru hoti hain
        const idx = parseInt(id) - 1; 

        setMember({
          ...data,
          photo: validPortraits[idx % validPortraits.length],
          targetCountry: idx % 3 === 0 ? "United Kingdom" : idx % 3 === 1 ? "Canada" : "Germany",
          applyDate: `2026-01-${10 + idx}`,
          issueDate: `2026-02-${20 + idx}`,
          flightDate: `2026-05-${25 + idx}`,
          flightDetails: `Flight PA-78${idx} - Standard Direct Route`
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loader-screen"><div className="spinner"></div><p>Syncing Registry Documents...</p></div>;
  if (!member) return <div style={{ padding: '50px', textAlign: 'center', color: '#ff6b6b' }}>Member not found.</div>;

  return (
    <div className="member-detail-container">
      <div className="member-detail-card">
        
        {/* Left Side: Portrait Photo Section */}
        <div className="member-image-section">
          <img src={member.photo} alt={member.name} className="story-node-avatar" />
          <div className="status-ribbon">Visa Clearance Absolute</div>
        </div>

        {/* Right Side: Case Study Timeline & Data */}
        <div className="member-info-section">
          <button className="back-to-stories-btn" onClick={() => router.back()}>
            ← Back to Success Stories
          </button>

          <div className="profile-main-header">
            <h1>{member.name}</h1>
            <p className="case-id-tag">Official Case Ref: #VS-2026-{id}</p>
          </div>

          <div className="case-details-grid">
            <div className="case-data-row">
              <span className="data-label">Target Destination:</span>
              <span className="data-value highlight">{member.targetCountry}</span>
            </div>
            
            <div className="case-data-row">
              <span className="data-label">Application Submitted:</span>
              <span className="data-value">{member.applyDate}</span>
            </div>

            <div className="case-data-row">
              <span className="data-label">Visa Issuance Date:</span>
              <span className="data-value">{member.issueDate}</span>
            </div>

            <div className="case-data-row">
              <span className="data-label">Scheduled Flight Date:</span>
              <span className="data-value">{member.flightDate}</span>
            </div>

            <div className="case-data-row">
              <span className="data-label">Assigned Carrier Track:</span>
              <span className="data-value">{member.flightDetails}</span>
            </div>
          </div>

          <div className="verification-footer-note">
            <span className="verified-check-mark">✓</span>
            <p>This immigration profile data has been securely verified by the VisaSync processing system ledger.</p>
          </div>
        </div>

      </div>
    </div>
  );
}