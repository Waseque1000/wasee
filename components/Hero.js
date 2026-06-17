"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, LayoutGrid } from "lucide-react";

export default function Hero() {
  return (
    <section>
      <div className="stacked-header-container">
        <h1 className="stacked-header-white mt-20">FULL STACK</h1>
        <h1 className="stacked-header-dark">DEVELOPER</h1>
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          maxWidth: "500px",
          marginBottom: "2rem",
          fontSize: "1rem",
          lineHeight: 1.1,
        }}
      >
        Passionate about building modern, user-friendly, and scalable web
        applications using the MERN Stack. I enjoy turning ideas into real-world
        digital products that create meaningful impact.
      </p>

      <div
        style={{
          display: "flex",
          gap: "3rem",
          marginBottom: "4rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              marginBottom: "0.25rem",
            }}
          >
            1.5+
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Years of
            <br />
            Experience
          </p>
        </div>
        <div>
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              marginBottom: "0.25rem",
            }}
          >
            +80
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Projects
            <br />
            Completed
          </p>
        </div>
        <div>
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: 800,
              marginBottom: "0.25rem",
            }}
          >
            8000+
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Students
            <br />
            Assisted
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        <motion.div
          whileHover={{ y: -5 }}
          style={{
            backgroundColor: "var(--accent-orange)",
            borderRadius: "24px",
            padding: "2rem",
            position: "relative",
            overflow: "hidden",
            minHeight: "240px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
              pointerEvents: "none",
            }}
          />
          <Layers
            size={32}
            color="white"
            style={{ position: "relative", zIndex: 1 }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.3,
              }}
            >
              MERN STACK,
              <br />
              REACT.JS,
              <br />
              EXPRESS.JS
            </h3>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "1.5rem",
              right: "1.5rem",
              border: "1px solid rgba(255,255,255,0.5)",
              borderRadius: "50%",
              padding: "0.5rem",
            }}
          >
            <ArrowRight size={20} color="white" />
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          style={{
            backgroundColor: "var(--accent-lime)",
            borderRadius: "24px",
            padding: "2rem",
            position: "relative",
            overflow: "hidden",
            minHeight: "240px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage:
                "linear-gradient(135deg, rgba(0,0,0,0.05) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.05) 75%, transparent 75%, transparent)",
              backgroundSize: "40px 40px",
              pointerEvents: "none",
            }}
          />
          <LayoutGrid
            size={32}
            color="#000"
            style={{ position: "relative", zIndex: 1 }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h3
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#000",
                lineHeight: 1.3,
              }}
            >
              NODE.JS,
              <br />
              MONGODB,
              <br />
              TAILWIND CSS
            </h3>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "1.5rem",
              right: "1.5rem",
              border: "1px solid rgba(0,0,0,0.3)",
              borderRadius: "50%",
              padding: "0.5rem",
            }}
          >
            <ArrowRight size={20} color="#000" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
