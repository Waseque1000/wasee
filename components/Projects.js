"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Gadget Hub",
    description: "E-Commerce Platform built with MERN stack & Firebase.",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Productivity drag-and-drop task system.",
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 3,
    title: "Tourist Guide",
    description: "Travel platform for destinations & booking.",
    image: "https://images.unsplash.com/photo-1488646953014-c8cb49dd225d?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 4,
    title: "Historical Artifacts Tracker",
    description: "Heritage management platform with digital records.",
    image: "https://images.unsplash.com/photo-1541887089-3221b6a38612?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 5,
    title: "Lingo Bingo",
    description: "Interactive language learning & vocabulary games.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 6,
    title: "Visa Platform",
    description: "Immigration & visa services application platform.",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=150&q=80",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="stacked-header-container">
        <h2 className="stacked-header-white">FEATURED</h2>
        <h2 className="stacked-header-dark">PROJECTS</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {projects.map((project, index) => (
          <motion.a
            href="#"
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1.5rem',
              padding: '1rem',
              borderRadius: '16px',
              transition: 'background 0.2s ease',
              cursor: 'pointer'
            }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <img 
              src={project.image} 
              alt={project.title} 
              style={{ width: '100px', height: '100px', borderRadius: '12px', objectFit: 'cover' }}
            />
            <div style={{ flexGrow: 1 }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.25rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{project.description}</p>
            </div>
            <ArrowUpRight size={24} color="var(--accent-orange)" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
