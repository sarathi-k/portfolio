"use client";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X, Zap, Sun, Moon } from "lucide-react";
import { useTheme } from "@/app/lib/ThemeContext";

const navLinks = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services",   href: "#services" },
  { label: "Contact",    href: "#contact" },
];

function ThemeToggle({ mobile = false }: { mobile?: boolean }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  if (mobile) {
    return (
      <motion.button
        onClick={toggle}
        className="w-9 h-9 rounded-full flex items-center justify-center"
        style={{
          background: dark ? "rgba(168,85,247,0.15)" : "rgba(245,158,11,0.15)",
          border: dark ? "1px solid rgba(168,85,247,0.4)" : "1px solid rgba(245,158,11,0.4)",
        }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle theme"
      >
        {dark ? <Moon size={16} className="text-purple-400" /> : <Sun size={16} style={{ color: "#f59e0b" }} />}
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={toggle}
      className="relative w-14 h-7 rounded-full flex items-center px-1"
      style={{
        background: dark ? "linear-gradient(135deg,#0a0e1a,#1a1040)" : "linear-gradient(135deg,#e0f2fe,#ddd6fe)",
        border: dark ? "1px solid rgba(168,85,247,0.4)" : "1px solid rgba(124,58,237,0.3)",
        boxShadow: dark ? "0 0 12px rgba(168,85,247,0.3)" : "0 0 12px rgba(124,58,237,0.2)",
        transition: "background 0.4s, border 0.4s, box-shadow 0.4s",
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="w-5 h-5 rounded-full flex items-center justify-center"
        animate={{ x: dark ? 0 : 27 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          background: dark ? "linear-gradient(135deg,#a855f7,#00f5ff)" : "linear-gradient(135deg,#f59e0b,#ec4899)",
          boxShadow: dark ? "0 0 10px rgba(168,85,247,0.8)" : "0 0 10px rgba(245,158,11,0.8)",
        }}
      >
        {dark ? <Moon size={11} className="text-white" /> : <Sun size={11} className="text-white" />}
      </motion.div>
    </motion.button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 50));

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[9999] px-6 py-4 transition-all duration-300"
      style={{
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.15)" : "none",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.button onClick={() => scrollTo("#home")} className="flex items-center gap-2 group" whileHover={{ scale: 1.05 }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center relative"
            style={{ background: "linear-gradient(135deg,#00f5ff22,#0066ff22)", border: "1px solid rgba(0,245,255,0.3)" }}>
            <Zap size={16} className="text-cyan-400" />
          </div>
          <span className="font-bold text-sm gradient-text tracking-widest uppercase">SK</span>
        </motion.button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-white/60 hover:text-purple-400 transition-colors duration-200 font-mono tracking-wide relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.4 }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-purple-400 group-hover:w-full transition-all duration-300" />
            </motion.button>
          ))}

          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            className="btn-neon px-4 py-2 rounded-lg text-sm font-mono"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.a>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <ThemeToggle />
          </motion.div>
        </div>

        {/* Mobile: theme + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle mobile />
          <button className="text-cyan-400" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="md:hidden mt-4 glass rounded-xl p-4 flex flex-col gap-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-left text-white/70 hover:text-cyan-400 transition-colors font-mono text-sm py-2 border-b border-white/5"
            >
              {link.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
