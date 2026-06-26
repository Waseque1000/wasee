"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Gadget Hub",
    description:
      "E-Commerce Platform built with MERN stack & Firebase.E-Commerce Platform built with MERN stack & Firebase.",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=150&q=80",
    live: "https://final-assignment-waseque.surge.sh/",
    github: "https://github.com/wasequearafat/gadget-hub",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Productivity drag-and-drop task system.",
    image:
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=150&q=80",
    live: "https://taskmanager.vercel.app",
    github: "https://github.com/wasequearafat/task-manager",
  },
  {
    id: 3,
    title: "Tourist Guide",
    description: "Travel platform for destinations & booking.",
    image:
      "https://images.unsplash.com/photo-1488646953014-c8cb49dd225d?auto=format&fit=crop&w=150&q=80",
    live: "https://touristguide.vercel.app",
    github: "https://github.com/wasequearafat/tourist-guide",
  },
  {
    id: 4,
    title: "Historical Artifacts Tracker",
    description: "Heritage management platform with digital records.",
    image:
      "https://images.unsplash.com/photo-1541887089-3221b6a38612?auto=format&fit=crop&w=150&q=80",
    live: "https://artifacts.vercel.app",
    github: "https://github.com/wasequearafat/artifacts-tracker",
  },
  {
    id: 5,
    title: "Lingo Bingo",
    description: "Interactive language learning & vocabulary games.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=150&q=80",
    live: "https://assignment-009-cfd88.web.app/",
    github: "https://github.com/wasequearafat/lingo-bingo",
  },
  {
    id: 6,
    title: "Visa Platform",
    description: "Immigration & visa services application platform.",
    image:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=150&q=80",
    live: "https://assignment-010-512d2.web.app/",
    github: "https://github.com/wasequearafat/visa-platform",
  },
  {
    id: 7,
    title: "Daily Planner",
    description: "Task management & scheduling application for daily planning.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=150&q=80",
    live: "https://note-flax-five.vercel.app/dashboard",
    github: "https://github.com/Waseque1000/Note",
  },
  {
    id: 8,
    title: "Bus Ticketing System",
    description: "Bus ticketing application for booking and management.",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=150&q=80",
    live: "https://tickets-inky-delta.vercel.app/",
    github: "https://github.com/Waseque1000/tickets",
  },
  {
    id: 9,
    title: "IELTS Preparation Platform",
    description: "Online platform for IELTS preparation and practice.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=150&q=80",
    live: "https://ielts-ten-teal.vercel.app/",
    github: "https://github.com/Waseque1000/IELTS",
  },
  {
    id: 10,
    title: "Site Checker",
    description: "Online platform for checking website availability.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=150&q=80",
    live: "https://site-checker-three.vercel.app/",
    github: "https://github.com/Waseque1000/siteChecker",
  },
  {
    id: 11,
    title: "Woo Weld Two",
    description:
      "WooCommerce store for welding tools and equipment.Buy products online with ease.and dashboard for easy management.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=150&q=80",
    live: "https://woo-weld-two.vercel.app/",
    github: "https://github.com/Waseque1000/Woo",
  },
  {
    id: 12,
    title: "QR Code Generator",
    description:
      "Generate QR codes for URLs, text, and more with this online tool.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=150&q=80",
    live: "https://qr-code-seven-theta.vercel.app/",
    github: "https://github.com/Waseque1000/qrCode",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="stacked-header-container">
        <h2 className="stacked-header-white">FEATURED</h2>
        <h2 className="stacked-header-dark">PROJECTS</h2>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
              backgroundColor: "rgba(255,255,255,0.03)",
              x: 5,
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              padding: "1rem",
              borderRadius: "16px",
              transition: "all .3s ease",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "12px",
                objectFit: "cover",
              }}
            />

            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  marginBottom: ".4rem",
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: ".9rem",
                  marginBottom: "1rem",
                }}
              >
                {project.description}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                }}
              >
                {/* Live Demo */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    background: "var(--accent-orange)",
                    color: "#fff",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  Live Demo
                  <ArrowUpRight size={16} />
                </a>

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,.15)",
                    color: "inherit",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  <FaGithub size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
