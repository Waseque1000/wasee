"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const highlights = [
  "💻 1+ Year Professional Development Experience",
  "💼 Former Front-End Developer at Softvence",
  "🚀 Full Stack MERN Developer",
  "Also proficient at Shopify, WordPress, and other CMS platforms",
  "🎓 Passionate Self-Learner",
  "🤝 Strong Communication & Team Collaboration",
  "📈 Focused on Scalable Solutions",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="stacked-header-container">
        <h2
          className="stacked-header-white"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          ABOUT
        </h2>
        <h2
          className="stacked-header-dark"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          ME
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          color: "var(--text-secondary)",
          lineHeight: 1.6,
          marginBottom: "2rem",
        }}
      >
        <p style={{ marginBottom: "1rem" }}>
          I am a Full Stack Web Developer based in Dhaka, Bangladesh, originally
          from Khagrachhari. I have professional experience as a Front-End
          Developer at Softvence, where I worked for one year building
          responsive and modern web applications.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          Currently, I work at Programming Hero as a Student Engagement
          Executive, helping students stay motivated and succeed throughout
          their learning journey.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          My passion lies in developing high-performance web applications that
          solve real-world problems. I enjoy learning new technologies, building
          side projects, and continuously improving my development skills.
        </p>
        <p>
          I believe technology should not only solve problems but also create
          meaningful experiences for users. Whether working on frontend
          interfaces or backend systems, I focus on writing clean, maintainable,
          and scalable code.
        </p>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--accent-orange)",
            marginBottom: "0.5rem",
          }}
        >
          Highlights
        </h3>
        {highlights.map((highlight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            style={{
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              padding: "1rem",
              borderRadius: "12px",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <ArrowUpRight size={16} color="var(--accent-orange)" />
            <span style={{ fontSize: "0.9rem" }}>{highlight}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
