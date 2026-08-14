"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  
  {
    id: 1,
    title: "Programming Hero",
    role: "Student Relations Executive",
    description: "Support students throughout their learning journey, conduct community activities, monitor progress, and provide technical guidance.",
    date: "Present"
  },
  {
    id: 2,
    title: "Softvence",
    role: "Front-End Developer",
    description: "Developed responsive and modern web applications using React.js and Tailwind CSS. Converted Figma designs into pixel-perfect interfaces and integrated REST APIs.",
    date: "1 Year"
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="stacked-header-container">
        <h2 className="stacked-header-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>2.5 YEAR OF</h2>
        <h2 className="stacked-header-dark" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>EXPERIENCE</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ 
              display: 'flex', 
              gap: '1.5rem',
              padding: '1.5rem',
              borderRadius: '16px',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              position: 'relative'
            }}
          >
            <div style={{ flexGrow: 1 }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>{exp.title}</h3>
              <p style={{ color: 'var(--accent-orange)', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>{exp.role}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem', maxWidth: '500px' }}>{exp.description}</p>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{exp.date}</span>
            </div>
            <ArrowUpRight size={20} color="var(--accent-orange)" style={{ flexShrink: 0 }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
