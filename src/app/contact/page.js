"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ContactUs = () => {
const [done, setDone] = useState(false);
const shouldReduceMotion = useReducedMotion();

// Replace this with your actual office address.
const mapQuery = encodeURIComponent(
"Grid Station 9, Gateway Tower, Capital Circle"
);

const mapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

// Scroll animation variants
const fadeUp = {
hidden: {
opacity: 0,
y: shouldReduceMotion ? 0 : 50,
},
visible: {
opacity: 1,
y: 0,
transition: {
duration: shouldReduceMotion ? 0 : 0.8,
ease: "easeOut",
},
},
};

const slideLeft = {
hidden: {
opacity: 0,
x: shouldReduceMotion ? 0 : -70,
},
visible: {
opacity: 1,
x: 0,
transition: {
duration: shouldReduceMotion ? 0 : 0.8,
ease: "easeOut",
},
},
};

const slideRight = {
hidden: {
opacity: 0,
x: shouldReduceMotion ? 0 : 70,
},
visible: {
opacity: 1,
x: 0,
transition: {
duration: shouldReduceMotion ? 0 : 0.8,
ease: "easeOut",
},
},
};

const revealViewport = {
once: false,
amount: 0.15,
};

return ( <div className="contact-page-wrapper">
{/* CONTACT FORM CARD */} <div className="contact-card-box"> <div className="contact-split-grid">
{/* LEFT BRANDING SECTION */}
<motion.div
className="contact-branding-side"
variants={slideLeft}
initial="hidden"
whileInView="visible"
viewport={revealViewport}
> <span className="contact-eyebrow">VISASYNC GLOBAL</span>


        <h2>Secure Comms Interface</h2>

        <p className="branding-description">
          Establish a telemetry connection handshake directly with
          corporate compliance administrators.
        </p>

        <div className="contact-node-list">
          <p>
            <span className="node-icon">📍</span>
            <strong>Base:</strong> Grid Station 9, Gateway Tower,
            Capital Circle
          </p>

          <p>
            <span className="node-icon">📧</span>
            <strong>Secure Ingest:</strong>{" "}
            protocols@visasync.global
          </p>
        </div>

        <div className="contact-status">
          <span className="status-dot"></span>
          Contact interface online
        </div>

        <div className="branding-decoration"></div>
      </motion.div>

      {/* RIGHT CONTACT FORM SECTION */}
      <motion.div
        className="contact-fields-side"
        variants={slideRight}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
      >
        {done ? (
          <motion.div
            className="form-success-alert"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="success-icon">✓</div>

            <h3>Handshake Verified</h3>

            <p>
              Your form has been submitted in this demo.
              No email has been sent.
            </p>

            <button
              type="button"
              className="submit-form-btn"
              onClick={() => setDone(false)}
            >
              Send Another Message <span>→</span>
            </button>
          </motion.div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="contact-actual-form"
          >
            <div className="form-heading">
              <span className="contact-eyebrow">GET IN TOUCH</span>

              <h3>Establish Connection</h3>

              <p>Send a message to our team.</p>
            </div>

            <div className="field-block">
              <label htmlFor="contact-name">
                Legal Name Signature
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="Your full name"
              />
            </div>

            <div className="field-block">
              <label htmlFor="contact-email">
                Network Return Relay (Email)
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder="you@example.com"
              />
            </div>

            <div className="field-block">
              <label htmlFor="contact-message">
                Transmission Message Payload
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="submit-form-btn"
              whileHover={
                shouldReduceMotion ? {} : { y: -3, scale: 1.01 }
              }
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              Send Message <span>→</span>
            </motion.button>

            <p className="form-note">
              Fill in the fields above to get started.
            </p>
          </form>
        )}
      </motion.div>
    </div>
  </div>

  {/* GOOGLE MAPS LOCATION SECTION */}
  <section className="contact-location-section">
    {/* LOCATION HEADING */}
    <motion.div
      className="location-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <span className="contact-eyebrow">FIND OUR OFFICE</span>

      <h2>Our Global Location</h2>

      <p>
        Find our office on the map and get directions for your visit.
      </p>

      <div className="heading-line"></div>
    </motion.div>

    {/* MAP CARD */}
    <motion.div
      className="location-card"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      whileHover={
        shouldReduceMotion ? {} : { y: -5 }
      }
      transition={{ duration: 0.4 }}
    >
      {/* GOOGLE MAP */}
      <div className="location-map">
        <iframe
          title="VisaSync Global Office Location"
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <div className="map-label">
          <span className="map-label-dot"></span>
          Office Location
        </div>
      </div>

      {/* LOCATION DETAILS */}
      <div className="location-details">
        <div className="location-pin">📍</div>

        <div className="location-info">
          <span className="location-small-label">
            VISASYNC GLOBAL
          </span>

          <h3>Our Headquarters</h3>

          <p>
            Grid Station 9, Gateway Tower, Capital Circle
          </p>
        </div>

        <motion.a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-btn"
          whileHover={
            shouldReduceMotion ? {} : { y: -3, scale: 1.03 }
          }
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
        >
          Get Directions <span>↗</span>
        </motion.a>
      </div>
    </motion.div>

    {/* BOTTOM INFORMATION */}
    <motion.div
      className="location-bottom-note"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <span>🌍</span>
      <p>Connecting people with opportunities around the world.</p>
    </motion.div>
  </section>

  {/* ALL CSS IS INTERNAL */}
  <style jsx>{`
    .contact-page-wrapper {
      min-height: 100vh;
      padding: 65px 24px 90px;
      background: linear-gradient(180deg, #f1faf9 0%, #ffffff 100%);
      color: #163b40;
      overflow: hidden;
      box-sizing: border-box;
    }

    .contact-card-box,
    .contact-location-section {
      width: 100%;
      max-width: 1150px;
      margin-left: auto;
      margin-right: auto;
    }

    .contact-card-box {
      overflow: hidden;
      border: 1px solid #dcebe8;
      border-radius: 24px;
      background: #ffffff;
      box-shadow: 0 20px 60px rgba(14, 76, 75, 0.1);
    }

    .contact-split-grid {
      display: grid;
      grid-template-columns: 0.9fr 1.1fr;
    }

    /* BRANDING SECTION */

    .contact-branding-side {
      position: relative;
      isolation: isolate;
      padding: 55px 42px;
      overflow: hidden;
      background: linear-gradient(
        145deg,
        #064e49 0%,
        #087f78 60%,
        #13a69a 100%
      );
      color: #ffffff;
    }

    .branding-decoration {
      position: absolute;
      z-index: -1;
      right: -110px;
      bottom: -120px;
      width: 280px;
      height: 280px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      box-shadow:
        0 0 0 30px rgba(255, 255, 255, 0.04),
        0 0 0 60px rgba(255, 255, 255, 0.025);
      animation: floatDecoration 7s ease-in-out infinite;
    }

    .contact-eyebrow {
      display: inline-block;
      margin-bottom: 14px;
      color: #0d9488;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 2px;
    }

    .contact-branding-side .contact-eyebrow {
      color: #a7f3e9;
    }

    .contact-branding-side h2 {
      margin: 10px 0 20px;
      font-size: clamp(27px, 3vw, 37px);
      font-weight: 800;
      line-height: 1.3;
    }

    .branding-description {
      margin-bottom: 35px;
      color: #d3eeea;
      font-size: 15px;
      line-height: 1.9;
    }

    .contact-node-list {
      display: grid;
      gap: 20px;
    }

    .contact-node-list p {
      margin: 0;
      color: #e4f7f4;
      font-size: 14px;
      line-height: 1.9;
      overflow-wrap: anywhere;
    }

    .contact-node-list strong {
      color: #ffffff;
    }

    .node-icon {
      margin-right: 8px;
    }

    .contact-status {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      margin-top: 35px;
      padding: 10px 14px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 30px;
      color: #e4f7f4;
      font-size: 12px;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #6ee7b7;
      box-shadow: 0 0 10px rgba(110, 231, 183, 0.7);
      animation: pulseDot 2s ease-in-out infinite;
    }

    /* CONTACT FORM */

    .contact-fields-side {
      display: flex;
      align-items: center;
      min-width: 0;
      padding: 45px;
      background: #ffffff;
    }

    .contact-actual-form {
      width: 100%;
    }

    .form-heading {
      margin-bottom: 28px;
    }

    .form-heading h3 {
      margin: 0 0 8px;
      color: #123f43;
      font-size: 25px;
      font-weight: 800;
    }

    .form-heading p,
    .form-note {
      color: #71858a;
      font-size: 13px;
      line-height: 1.7;
    }

    .field-block {
      display: flex;
      flex-direction: column;
      gap: 9px;
      margin-bottom: 21px;
    }

    .field-block label {
      color: #23494c;
      font-size: 13px;
      font-weight: 700;
    }

    .field-block input,
    .field-block textarea {
      width: 100%;
      padding: 14px 15px;
      box-sizing: border-box;
      border: 1px solid #d8e6e4;
      border-radius: 10px;
      background: #f9fcfc;
      color: #173f42;
      font: inherit;
      font-size: 14px;
      outline: none;
      transition:
        border-color 0.25s ease,
        box-shadow 0.25s ease,
        background 0.25s ease;
    }

    .field-block input:focus,
    .field-block textarea:focus {
      border-color: #0d9488;
      background: #ffffff;
      box-shadow: 0 0 0 4px rgba(13, 148, 136, 0.1);
    }

    .field-block textarea {
      min-height: 120px;
      resize: vertical;
    }

    .submit-form-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
      padding: 15px 20px;
      border: none;
      border-radius: 10px;
      background: linear-gradient(110deg, #087f78, #0da99b);
      color: #ffffff;
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(8, 127, 120, 0.12);
    }

    .form-note {
      margin: 14px 0 0;
      text-align: center;
    }

    .form-success-alert {
      width: 100%;
      padding: 35px 10px;
      text-align: center;
    }

    .success-icon {
      display: grid;
      place-items: center;
      width: 65px;
      height: 65px;
      margin: 0 auto 20px;
      border-radius: 50%;
      background: #d9f8ee;
      color: #07846e;
      font-size: 32px;
      font-weight: 800;
    }

    .form-success-alert h3 {
      color: #087f78;
      font-size: 25px;
    }

    .form-success-alert p {
      margin-bottom: 25px;
      color: #71858a;
      line-height: 1.8;
    }

    /* LOCATION SECTION */

    .contact-location-section {
      margin-top: 90px;
    }

    .location-heading {
      margin-bottom: 35px;
      text-align: center;
    }

    .location-heading h2 {
      margin: 0 0 14px;
      color: #123f43;
      font-size: clamp(28px, 4vw, 40px);
      font-weight: 800;
      line-height: 1.3;
    }

    .location-heading > p {
      max-width: 600px;
      margin: 0 auto;
      color: #71858a;
      font-size: 15px;
      line-height: 1.8;
    }

    .heading-line {
      width: 65px;
      height: 4px;
      margin: 22px auto 0;
      border-radius: 5px;
      background: linear-gradient(90deg, #087f78, #50d5c4);
    }

    .location-card {
      overflow: hidden;
      border: 1px solid #dcebe8;
      border-radius: 22px;
      background: #ffffff;
      box-shadow: 0 18px 50px rgba(14, 76, 75, 0.09);
      transform-origin: center;
    }

    .location-map {
      position: relative;
      width: 100%;
      height: 420px;
      overflow: hidden;
      background: #e6f3f1;
    }

    .location-map iframe {
      display: block;
      width: 100%;
      height: 100%;
    }

    .map-label {
      position: absolute;
      top: 18px;
      left: 18px;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 11px 15px;
      border: 1px solid rgba(255, 255, 255, 0.8);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.96);
      color: #164c49;
      font-size: 12px;
      font-weight: 800;
      box-shadow: 0 4px 18px rgba(15, 50, 50, 0.12);
      pointer-events: none;
    }

    .map-label-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #0d9488;
    }

    .location-details {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 28px 32px;
    }

    .location-pin {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 58px;
      height: 58px;
      border-radius: 16px;
      background: #e0f5f1;
      font-size: 26px;
    }

    .location-info {
      flex: 1;
      min-width: 0;
    }

    .location-small-label {
      display: block;
      margin-bottom: 6px;
      color: #0d9488;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }

    .location-info h3 {
      margin: 0 0 8px;
      color: #123f43;
      font-size: 21px;
      font-weight: 800;
    }

    .location-info p {
      margin: 0;
      color: #71858a;
      font-size: 14px;
      line-height: 1.8;
      overflow-wrap: anywhere;
    }

    .directions-btn {
      display: inline-flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 14px 20px;
      border-radius: 10px;
      background: #087f78;
      color: #ffffff;
      text-decoration: none;
      font-size: 14px;
      font-weight: 800;
      box-shadow: 0 7px 18px rgba(8, 127, 120, 0.14);
    }

    .location-bottom-note {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-top: 28px;
      text-align: center;
    }

    .location-bottom-note > span {
      font-size: 22px;
    }

    .location-bottom-note p {
      color: #71858a;
      font-size: 14px;
      line-height: 1.7;
    }

    /* CSS ANIMATIONS */

    @keyframes pulseDot {
      0%,
      100% {
        opacity: 1;
        box-shadow: 0 0 10px rgba(110, 231, 183, 0.7);
      }

      50% {
        opacity: 0.55;
        box-shadow: 0 0 3px rgba(110, 231, 183, 0.3);
      }
    }

    @keyframes floatDecoration {
      0%,
      100% {
        transform: translateY(0) rotate(0deg);
      }

      50% {
        transform: translateY(-15px) rotate(8deg);
      }
    }

    /* TABLET */

    @media (max-width: 800px) {
      .contact-split-grid {
        grid-template-columns: 1fr;
      }

      .contact-branding-side {
        padding: 40px 30px;
      }

      .contact-fields-side {
        padding: 35px 30px;
      }

      .contact-location-section {
        margin-top: 65px;
      }

      .location-map {
        height: 340px;
      }
    }

    /* MOBILE */

    @media (max-width: 520px) {
      .contact-page-wrapper {
        padding: 30px 14px 55px;
      }

      .contact-card-box {
        border-radius: 18px;
      }

      .contact-branding-side {
        padding: 32px 22px;
      }

      .contact-fields-side {
        padding: 30px 20px;
      }

      .contact-branding-side h2 {
        font-size: 28px;
      }

      .location-map {
        height: 270px;
      }

      .location-details {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        padding: 24px 20px;
      }

      .location-pin {
        width: 48px;
        height: 48px;
        font-size: 22px;
      }

      .location-info h3 {
        font-size: 19px;
      }

      .directions-btn {
        width: 100%;
        box-sizing: border-box;
      }

      .location-bottom-note {
        align-items: flex-start;
      }
    }

    /* RESPECT ACCESSIBILITY SETTINGS */

    @media (prefers-reduced-motion: reduce) {
      .branding-decoration,
      .status-dot {
        animation: none;
      }
    }
  `}</style>
</div>


);
};

export default ContactUs;
