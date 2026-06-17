"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ 
              position: 'relative', 
              aspectRatio: '3/4', 
              borderRadius: '24px', 
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                alt="Portrait" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 style={{ marginBottom: '1.5rem' }}>Designing with purpose, building with passion.</h2>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
              I'm a multi-disciplinary designer and developer based in San Francisco. With over 8 years of experience, I specialize in creating premium digital experiences that bridge the gap between aesthetics and functionality.
            </p>
            <p style={{ marginBottom: '2.5rem', fontSize: '1.125rem' }}>
              My approach focuses on clean typography, intuitive user interfaces, and robust engineering. Whether it's a dynamic portfolio, a complex SaaS dashboard, or an engaging marketing site, I bring a detail-oriented mindset to every project.
            </p>
            
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>8+</h3>
                <p style={{ fontSize: '0.875rem' }}>Years Experience</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>120</h3>
                <p style={{ fontSize: '0.875rem' }}>Projects Completed</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>15</h3>
                <p style={{ fontSize: '0.875rem' }}>Awards Won</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
