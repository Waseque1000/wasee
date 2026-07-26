"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Dhaka Bus Route",
    description:
      "Real-time bus route navigation system for Dhaka city with interactive maps and route planning.",
    image: "https://i.ibb.co.com/Z6pPppWc/Screenshot-at-Jul-26-20-42-24.png",
    live: "https://v0-dhaka-bus-route.vercel.app/",
    github: "https://github.com/wasequearafat/artifacts-tracker",
    tags: ["React", "Leaflet", "API"],
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Drag-and-drop productivity system for managing daily tasks with boards and real-time collaboration.",
    image:
      "https://i.ibb.co.com/n8CGxQz4/screencapture-daily-task-rho-sage-vercel-app-2026-07-26-20-32-24.png",
    live: "https://daily-task-rho-sage.vercel.app/",
    github: "https://github.com/wasequearafat/task-manager",
    tags: ["React", "DnD", "Firebase"],
  },
  {
    id: 3,
    title: "Children Learning Platform",
    description:
      "Interactive educational platform with gamified lessons, quizzes, and progress tracking for kids.",
    image:
      "https://i.ibb.co.com/tMvKc6mJ/screencapture-manha-kappa-vercel-app-2026-07-26-20-37-10.png",
    live: "https://manha-kappa.vercel.app/",
    github: "https://github.com/wasequearafat/tourist-guide",
    tags: ["Next.js", "Tailwind", "Auth"],
  },
  {
    id: 4,
    title: "Food Panda",
    description:
      "Online food delivery marketplace with restaurant management, real-time ordering, and payment integration.",
    image: "https://i.ibb.co.com/nhwD5r6/food.png",
    live: "https://foodpanda-self.vercel.app/",
    github: "https://github.com/wasequearafat/artifacts-tracker",
    tags: ["React", "Node.js", "Stripe"],
  },
  {
    id: 5,
    title: "Lingo Bingo",
    description:
      "Language learning platform with interactive vocabulary games, spaced repetition, and progress tracking.",
    image:
      "https://i.ibb.co.com/HfZ5LG6g/screencapture-assignment-009-cfd88-web-app-2026-07-26-20-59-53.png",
    live: "https://assignment-009-cfd88.web.app/",
    github: "https://github.com/wasequearafat/lingo-bingo",
    tags: ["React", "Firebase", "Games"],
  },
  {
    id: 6,
    title: "Visa Platform",
    description:
      "Comprehensive visa application management system with document upload, status tracking, and notifications.",
    image:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80",
    live: "https://assignment-010-512d2.web.app/",
    github: "https://github.com/wasequearafat/visa-platform",
    tags: ["React", "Formik", "Firebase"],
  },
  {
    id: 7,
    title: "Token Builder",
    description:
      "Blockchain-powered token creation platform for minting and managing custom digital tokens with ease.",
    image: "https://i.ibb.co.com/1YQxNp09/token.png",
    live: "https://token-builder-frontend.vercel.app/",
    github: "https://github.com/Waseque1000/Note",
    tags: ["React", "Web3", "Solidity"],
  },
  {
    id: 8,
    title: "Bus Ticketing System",
    description:
      "End-to-end bus ticket booking platform with seat selection, payment gateway, and trip management.",
    image: "https://i.ibb.co.com/wF4BbL24/ticket.png",
    live: "https://tickets-inky-delta.vercel.app/",
    github: "https://github.com/Waseque1000/tickets",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 9,
    title: "IELTS Preparation Platform",
    description:
      "AI-powered IELTS preparation with practice tests, performance analytics, and personalized study plans.",
    image:
      "https://i.ibb.co.com/5XzFQMmf/screencapture-ielts-ten-teal-vercel-app-2026-07-26-20-29-37.png",
    live: "https://ielts-ten-teal.vercel.app/",
    github: "https://github.com/Waseque1000/IELTS",
    tags: ["Next.js", "AI", "Quiz"],
  },
  {
    id: 10,
    title: "Site Checker",
    description:
      "Website uptime monitoring tool with instant alerts, response time tracking, and detailed reporting.",
    image:
      "https://i.ibb.co.com/W4yChKx6/screencapture-site-checker-three-vercel-app-2026-07-26-20-30-27.png",
    live: "https://site-checker-three.vercel.app/",
    github: "https://github.com/Waseque1000/siteChecker",
    tags: ["React", "API", "Uptime"],
  },
  {
    id: 11,
    title: "Woo Weld Two",
    description:
      "WooCommerce store for welding equipment with product management, cart, and admin dashboard.",
    image:
      "https://i.ibb.co.com/Qj8DYSFw/screencapture-woo-weld-two-vercel-app-2026-07-26-20-34-53.png",
    live: "https://woo-weld-two.vercel.app/",
    github: "https://github.com/Waseque1000/Woo",
    tags: ["Next.js", "WooCommerce", "Shop"],
  },
  {
    id: 12,
    title: "QR Code Generator",
    description:
      "Dynamic QR code generator supporting URLs, text, vCards, and WiFi with customizable designs and analytics.",
    image:
      "https://i.ibb.co.com/jZHq2cNh/screencapture-qr-code-seven-theta-vercel-app-2026-07-26-20-35-34.png",
    live: "https://qr-code-seven-theta.vercel.app/",
    github: "https://github.com/Waseque1000/qrCode",
    tags: ["React", "Canvas", "API"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(244,108,56,0.07) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: 0,
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(197,255,65,0.05) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="stacked-header-container"
          style={{ marginBottom: "4rem" }}
        >
          <h2 className="stacked-header-white">FEATURED</h2>
          <h2 className="stacked-header-dark">PROJECTS</h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              marginTop: "0.75rem",
              textTransform: "none",
              letterSpacing: "normal",
              fontWeight: 400,
              maxWidth: "460px",
              lineHeight: 1.6,
            }}
          >
            A curated selection of projects that showcase my expertise in
            full-stack development and design.
          </p>
        </motion.div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8rem",
          }}
        >
          {projects.map((project, index) => (
            <ShowcaseItem
              key={project.id}
              project={project}
              index={index}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseItem({ project, index, isReversed }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="showcase-row"
      style={{
        display: "flex",
        flexDirection: isReversed ? "row-reverse" : "row",
        gap: "3rem",
        alignItems: "center",
      }}
    >
      <div
        style={{
          flex: "0 0 55%",
          position: "relative",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        }}
      >
        <motion.img
          src={project.image}
          alt={project.title}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.6 }}
          style={{
            width: "100%",
            display: "block",
            borderRadius: "12px",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        />
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "3.5rem",
              fontWeight: 900,
              color: "var(--accent-orange)",
              opacity: 0.3,
              lineHeight: 1,
              fontFeatureSettings: "'tnum'",
            }}
          >
            {number}
          </span>
          <div
            style={{
              flex: 1,
              height: "1px",
              background: "var(--border-color)",
            }}
          />
        </div>

        <h3
          style={{
            fontSize: "1.75rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "var(--text-primary)",
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: "0.925rem",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            marginBottom: "1.25rem",
            maxWidth: "90%",
          }}
        >
          {project.description}
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "1.75rem",
          }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 12px",
                borderRadius: "99px",
                border: "1px solid var(--border-color)",
                fontSize: "0.775rem",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <a
            href={project.live}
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
              transition: "opacity 0.2s, transform 0.2s",
              transform: "translateY(0)",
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
            Live Demo
            <ExternalLink size={15} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 22px",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 500,
              transition: "background 0.2s, border-color 0.2s, transform 0.2s",
              transform: "translateY(0)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              e.currentTarget.style.borderColor = "var(--accent-orange)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "var(--border-color)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <FaGithub size={16} />
            Source Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}
