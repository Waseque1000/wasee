"use client";

import { motion } from "framer-motion";
import { Home, FolderGit2, Briefcase, Wrench, User } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <motion.nav
      className="floating-nav"
      aria-label="Main navigation"
      initial={{ y: -50, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.6 }}
    >
      <Link href="#" className="nav-icon" aria-label="Home"><Home size={20} /></Link>
      <Link href="#projects" className="nav-icon" aria-label="Projects"><FolderGit2 size={20} /></Link>
      <Link href="#experience" className="nav-icon" aria-label="Experience"><Briefcase size={20} /></Link>
      <Link href="#tools" className="nav-icon" aria-label="Tools"><Wrench size={20} /></Link>
      <Link href="#about" className="nav-icon" aria-label="About"><User size={20} /></Link>
      <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 0.5rem' }} aria-hidden="true"></div>
      <ThemeToggle />
    </motion.nav>
  );
}
