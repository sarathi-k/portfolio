"use client";
import { motion } from "framer-motion";
import { GitFork, Link, Mail, ArrowUp, Zap } from "lucide-react";
const Github = GitFork;
const Linkedin = Link;

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      {/* Top wave/grid line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00f5ff40, #0066ff40, #7c3aed40, transparent)" }} />

      {/* Ambient glow */}
      <div className="ambient-blob w-96 h-32 opacity-10 -top-8 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(ellipse, #00f5ff, transparent)", filter: "blur(40px)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 pb-10 border-b border-white/5">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.2)" }}>
                <Zap size={16} className="text-cyan-400" />
              </div>
              <span className="font-bold gradient-text tracking-widest uppercase text-sm">Sarathi Kumar K</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed max-w-xs">
              Software Developer · AI Engineer · Biometric Systems Developer building the future, one system at a time.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-cyan-400/60 uppercase tracking-widest">Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {["Home", "About", "Skills", "Projects", "Experience", "Services", "Contact"].map(link => (
                <button
                  key={link}
                  onClick={() => document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" })}
                  className="text-xs text-white/40 hover:text-cyan-400 transition-colors text-left font-mono"
                >
                  &gt; {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-cyan-400/60 uppercase tracking-widest">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: "mailto:sarathikumar.k21@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-cyan-400 transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                  whileHover={{ scale: 1.1, borderColor: "rgba(0,245,255,0.4)", boxShadow: "0 0 12px rgba(0,245,255,0.25)" }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
            <p className="text-xs text-white/30 font-mono">sarathikumar.k21@gmail.com</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-xs text-white/25 font-mono">
            © {new Date().getFullYear()} Sarathi Kumar K — Built with Next.js & ❤️
          </p>
          <motion.button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-cyan-400 transition-all"
            style={{ background: "rgba(0,245,255,0.06)", border: "1px solid rgba(0,245,255,0.15)" }}
            whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(0,245,255,0.3)" }}
            whileTap={{ scale: 0.9 }}
            title="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
