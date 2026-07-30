"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import img1 from "../public/hero.jpeg";

export default function ProfileCard() {
  return (
    <motion.div
      className="profile-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        border: "1px solid rgba(255, 255, 255, 0.12)", // subtle border
        borderRadius: "16px",
      }}
    >
      <div className="profile-card-img-bg">
        <img
          src={img1.src || "/hero.jpeg"}
          alt="Waseque Arafat"
          style={{
            width: "100%",
            aspectRatio: "1",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,

            backgroundSize: "16px 16px",
            opacity: 0.5,
            pointerEvents: "none",
          }}
        />
      </div>

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: 800,
          marginBottom: "0.25rem",
          letterSpacing: "-0.02em",
        }}
      >
        Waseque Arafat
      </h2>
      <p
        style={{
          color: "var(--text-secondary)",
          fontWeight: 600,
          fontSize: "0.875rem",
          marginBottom: "1rem",
        }}
      >
        Full Stack Web Developer
      </p>

      <div
        style={{
          background: "var(--accent-orange)",
          color: "#fff",
          padding: "0.25rem",
          borderRadius: "50%",
          marginBottom: "1rem",
          display: "inline-flex",
        }}
      >
        <Flame size={16} />
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: "0.9rem",
          marginBottom: "2rem",
          lineHeight: 1.5,
        }}
      >
        I build scalable and meaningful web applications.
      </p>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          color: "var(--accent-orange)",
          marginBottom: "1rem",
        }}
      >
        <a
          href="https://www.linkedin.com/in/waseque-arafat/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          style={{
            padding: "0.5rem",
            background: "rgba(244, 108, 56, 0.1)",
            borderRadius: "50%",
          }}
        >
          <FaLinkedin size={18} />
        </a>
        <a
          href="https://github.com/Waseque1000"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          style={{
            padding: "0.5rem",
            background: "rgba(244, 108, 56, 0.1)",
            borderRadius: "50%",
          }}
        >
          <FaGithub size={18} />
        </a>
        <a
          href="mailto:wasequework@gmail.com"
          aria-label="Send email"
          style={{
            padding: "0.5rem",
            background: "rgba(244, 108, 56, 0.1)",
            borderRadius: "50%",
          }}
        >
          <FaEnvelope size={18} />
        </a>
      </div>

      <a
        href="https://drive.google.com/file/d/1qYuAYNN6I8P1ZDVHKkOxS96l4dNYQvPb/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 22px",
          borderRadius: "8px",
          background: "var(--accent-orange)",
          color: "#fff",
          textDecoration: "none",
          fontSize: "0.875rem",
          fontWeight: 600,
          marginBottom: "1rem",
          transition: "opacity 0.2s, transform 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = "0.85";
          e.currentTarget.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = "1";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <FaDownload size={14} />
        Download CV
      </a>
      <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>📍 Dhaka, Bangladesh</p>
    </motion.div>
  );
}
