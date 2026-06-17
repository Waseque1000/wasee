"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "Shopify", "Tailwind CSS", "Framer Motion", "GSAP"]
  },
  {
    title: "Backend",
    items: ["Node.js", "PostgreSQL", "GraphQL", "REST APIs", "MongoDB", "Firebase"]
  },
  {
    title: "Design & UX",
    items: ["Figma", "Framer", "UI/UX", "Animation", "Accessibility", "Performance"]
  },
  {
    title: "Tools",
    items: ["Git", "Docker", "Vercel", "VS Code"]
  }
];

export default function Tools() {
  return (
    <section id="tools" className="section">
      <div className="stacked-header-container">
        <h2 className="stacked-header-white" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>STACK &</h2>
        <h2 className="stacked-header-dark" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>TOOLING</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {categories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ 
              backgroundColor: 'var(--bg-surface)',
              padding: '1.5rem',
              borderRadius: '16px',
              border: '1px solid var(--border-color)'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.25rem', color: 'var(--accent-orange)' }}>
              {category.title}
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {category.items.map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--text-secondary)' }} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
