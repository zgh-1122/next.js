"use client";
// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Home = () => {
  const router = useRouter();
  const [heroAnimate, setHeroAnimate] = useState(false);
  const [boxesVisible, setBoxesVisible] = useState(false);
  const featuresRef = useRef(null);

  // Hero section text animation logic (1 second delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroAnimate(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Boxes scroll reveal dynamic logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // rootMargin aur threshold ko set kiya taake user jaise hi thoda scroll kare, boxes trigger ho jayein
        if (entry.isIntersecting) {
          setBoxesVisible(true);
          observer.unobserve(entry.target); // Ek baar appear hone ke baad track karna stop karein
        }
      },
      { 
        rootMargin: "0px 0px -50px 0px", // Boxes screen par aane se thoda pehle hi trigger ho jayein
        threshold: 0.05 
      }
    );

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-layout">
      {/* Hero Showcase Section */}
      <div className="hero-showcase">
        <div className={`hero-content-cover ${heroAnimate ? 'hero-animate-up' : ''}`}>
          <h1>Your Gateway to the World Starts Here.</h1>
          <p>Seamless global immigration consultancy, real-time visa telemetry registries, and trusted travel architecture.</p>
          
          <div className="hero-btn-group">
            <button className="cta-btn-main" onClick={() => navigate('/visas')}>
              Explore Visas Offered →
            </button>
            <button className="cta-btn-secondary" onClick={() => navigate('/journey')}>
              Our Journey
            </button>
          </div>
        </div>
      </div>

      {/* Features Intro Section - Yahan hum ref aur dynamic class use kar rahe hain */}
      <div 
        ref={featuresRef} 
        className={`features-intro ${boxesVisible ? 'boxes-reveal-active' : ''}`}
      >
        <h2>Why Corporate Entities Trust VisaSync?</h2>
        <div className="features-strip-grid">
          {/* Box 1 */}
          <div className="feat-block item-1">
            <div className="feat-icon">🌐</div>
            <h3>99.2% Success Rate</h3>
            <p>Validated tracking processing systems ensure flawless clearance results.</p>
          </div>
          {/* Box 2 */}
          <div className="feat-block item-2">
            <div className="feat-icon">⚡</div>
            <h3>Real-time Sync</h3>
            <p>Direct API synchronization updates clients on every stage of deployment.</p>
          </div>
          {/* Box 3 */}
          <div className="feat-block item-3">
            <div className="feat-icon">🛡️</div>
            <h3>Government Verified</h3>
            <p>Full legal authentication compliance across 45+ destination nations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;