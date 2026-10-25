"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const OurJourney = () => {
const shouldReduceMotion = useReducedMotion();

const narrativeNodes = [
{
year: "2021",
title: "The Inception of VisaSync",
desc: "Started as a dedicated advisory board with a vision to simplify cross-border migration channels and legal verification setups for students and young professionals.",
img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=600",
},
{
year: "2023",
title: "Expanding Global Reach",
desc: "Partnered directly with international education networks and migration chambers, securing custom immigration pipelines for over 10,000+ applicants.",
img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600",
},
{
year: "2026",
title: "Digital Ecosystem Transition",
desc: "Fully automated our visa tracking and profile confirmation architecture, providing clear end-to-end processing transparency for worldwide destinations.",
img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600",
},
];

const revealAnimation = (direction) => ({
hidden: {
opacity: 0,
x: shouldReduceMotion ? 0 : direction === "left" ? -70 : 70,
y: shouldReduceMotion ? 0 : 35,
},
visible: {
opacity: 1,
x: 0,
y: 0,
transition: {
duration: shouldReduceMotion ? 0 : 0.8,
ease: "easeOut",
},
},
});

return ( <div className="journey-page-wrapper"> <div className="journey-content-box">
<motion.div
className="journey-header"
initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -25 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
> <h1> <u>Our Path to Global Excellence</u> </h1>


      <p>
        How we evolved from a regional consultancy into a trusted
        international processing hub.
      </p>
    </motion.div>

    <div className="timeline-layout">
      {narrativeNodes.map((node, index) => {
        const direction = index % 2 === 0 ? "left" : "right";

        return (
          <motion.div
            key={node.year}
            className={`timeline-segment ${
              direction === "left" ? "left-align" : "right-align"
            }`}
            variants={revealAnimation(direction)}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >
            <motion.div
              className="segment-badge"
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.6,
              }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {node.year}
            </motion.div>

            <div className="segment-card">
              <div className="segment-image-wrapper">
                <motion.img
                  src={node.img}
                  alt={node.title}
                  className="segment-img"
                  loading="lazy"
                  whileHover={
                    shouldReduceMotion ? {} : { scale: 1.07 }
                  }
                  transition={{ duration: 0.4 }}
                />
              </div>

              <div className="segment-body">
                <h3>{node.title}</h3>
                <p>{node.desc}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>

  <style jsx>{`
    .journey-page-wrapper {
      width: 100%;
      overflow: hidden;
    }

    .journey-content-box {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 24px;
      box-sizing: border-box;
    }

    .journey-header {
      text-align: center;
      margin-bottom: 70px;
    }

    .journey-header h1 {
      font-size: clamp(28px, 4vw, 44px);
      font-weight: 800;
      color: #087f78;
      margin-bottom: 18px;
      text-decoration-color: #20b8a8;
      text-underline-offset: 10px;
    }

    .journey-header p {
      max-width: 650px;
      margin: 20px auto 0;
      color: #64748b;
      font-size: 17px;
      line-height: 1.8;
    }

    .timeline-layout {
      position: relative;
      width: 100%;
    }

    .timeline-layout::before {
      content: "";
      position: absolute;
      left: 50%;
      top: 0;
      bottom: 0;
      width: 3px;
      background: linear-gradient(
        to bottom,
        #087f78,
        #36c7b5,
        #b4eee5
      );
      transform: translateX(-50%);
      border-radius: 10px;
    }

    .timeline-segment {
      position: relative;
      width: 50%;
      padding: 0 45px 65px;
      box-sizing: border-box;
    }

    .left-align {
      margin-right: auto;
      text-align: right;
    }

    .right-align {
      margin-left: 50%;
      text-align: left;
    }

    .segment-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 85px;
      padding: 10px 20px;
      margin-bottom: 20px;
      background: #087f78;
      color: white;
      font-size: 18px;
      font-weight: 800;
      border-radius: 30px;
      box-shadow: 0 5px 18px rgba(8, 127, 120, 0.2);
    }

    .segment-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 12px 35px rgba(15, 23, 42, 0.08);
      transition:
        box-shadow 0.3s ease,
        border-color 0.3s ease;
    }

    .segment-card:hover {
      box-shadow: 0 18px 45px rgba(8, 127, 120, 0.16);
      border-color: #8ce0d5;
    }

    .segment-image-wrapper {
      width: 100%;
      height: 220px;
      overflow: hidden;
    }

    .segment-img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .segment-body {
      padding: 25px;
    }

    .segment-body h3 {
      color: #087f78;
      font-size: 22px;
      font-weight: 800;
      line-height: 1.4;
      margin: 0 0 14px;
    }

    .segment-body p {
      color: #64748b;
      font-size: 15px;
      line-height: 1.9;
      margin: 0;
    }

    @media (max-width: 768px) {
      .journey-content-box {
        padding: 40px 18px;
      }

      .journey-header {
        margin-bottom: 45px;
      }

      .timeline-layout::before {
        left: 12px;
      }

      .timeline-segment,
      .right-align,
      .left-align {
        width: 100%;
        margin-left: 0;
        margin-right: 0;
        padding: 0 0 45px 38px;
        text-align: left;
      }

      .segment-badge {
        min-width: 75px;
        font-size: 16px;
        padding: 8px 16px;
      }

      .segment-image-wrapper {
        height: 190px;
      }

      .segment-body {
        padding: 20px;
      }

      .segment-body h3 {
        font-size: 20px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .segment-card {
        transition: none;
      }
    }
  `}</style>
</div>


);
};

export default OurJourney;
