"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GitFork, Link, Mail, Download, ChevronDown, Terminal, Cpu, Zap } from "lucide-react";
const Github = GitFork;
const Linkedin = Link;

const roles = [
  "Python Developer 🐍",
  "AI Engineer 🤖",
  "ML Engineer 🧠",
  "Deep Learning Developer ⚡",
  "Biometric Systems Architect 🔬",
  "Full Stack Developer 💻",
  "Computer Vision Engineer 👁️",
];

const liveCodeLines = [
  { text: 'model = BiometricAI()', color: '#00f5ff' },
  { text: 'accuracy = model.train()', color: '#a855f7' },
  { text: '# accuracy: 99.4% 🎯', color: '#22c55e' },
  { text: 'deploy(model, "prod")', color: '#f59e0b' },
];

const floatEmojis = [
  { emoji: "🤖", x: "8%",  y: "15%", delay: 0 },
  { emoji: "🧠", x: "88%", y: "20%", delay: 1.2 },
  { emoji: "⚡", x: "5%",  y: "65%", delay: 0.6 },
  { emoji: "🔬", x: "92%", y: "60%", delay: 1.8 },
  { emoji: "✨", x: "50%", y: "8%",  delay: 0.4 },
  { emoji: "🛸", x: "75%", y: "80%", delay: 2.0 },
];

function TypeWriter() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = roles[roleIdx];
    const delay = deleting ? 35 : 70;
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2000);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx(r => (r + 1) % roles.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  return (
    <span className="text-cyan-400 font-mono">
      {text}
      <span className="inline-block w-0.5 h-5 bg-cyan-400 ml-0.5 align-middle"
        style={{ animation: "blink 1s step-end infinite" }} />
    </span>
  );
}

function LiveCodeTerminal() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [displayed, setDisplayed] = useState<{ text: string; color: string }[]>([]);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const b = setInterval(() => setBlink(v => !v), 500);
    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    if (lineIdx >= liveCodeLines.length) {
      const reset = setTimeout(() => {
        setDisplayed([]);
        setLineIdx(0);
        setCharIdx(0);
      }, 3000);
      return () => clearTimeout(reset);
    }
    const line = liveCodeLines[lineIdx].text;
    if (charIdx < line.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), 55 + Math.random() * 25);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, liveCodeLines[lineIdx]]);
        setLineIdx(l => l + 1);
        setCharIdx(0);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx]);

  const currentLine = lineIdx < liveCodeLines.length ? liveCodeLines[lineIdx].text.slice(0, charIdx) : "";
  const currentColor = lineIdx < liveCodeLines.length ? liveCodeLines[lineIdx].color : "#f1f5f9";

  return (
    <motion.div
      className="rounded-xl overflow-hidden"
      style={{
        background: "rgba(4, 8, 20, 0.9)",
        border: "1px solid rgba(0,245,255,0.2)",
        boxShadow: "0 0 30px rgba(0,245,255,0.08)",
        backdropFilter: "blur(16px)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4 }}
    >
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5"
        style={{ background: "rgba(0,245,255,0.04)" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-70"/>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-70"/>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-70"/>
        <span className="text-xs font-mono text-white/30 ml-2">sarathi_live.py</span>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px #00ff88" }}/>
          <span className="text-[10px] font-mono text-emerald-400/60">LIVE</span>
        </div>
      </div>
      <div className="p-3 font-mono text-xs space-y-0.5 min-h-[72px]">
        {displayed.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
            <span className="text-white/20 w-4 text-right flex-shrink-0">{i + 1}</span>
            <span style={{ color: line.color }}>{line.text}</span>
          </motion.div>
        ))}
        {lineIdx < liveCodeLines.length && (
          <div className="flex gap-2">
            <span className="text-white/20 w-4 text-right flex-shrink-0">{displayed.length + 1}</span>
            <span style={{ color: currentColor }}>
              {currentLine}
              <span className="inline-block w-1.5 h-3 rounded-sm align-middle ml-px"
                style={{ background: "#00f5ff", opacity: blink ? 1 : 0 }}/>
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function HUDOrb() {
  return (
    <div className="relative w-72 h-72 md:w-[420px] md:h-[420px] flex items-center justify-center">
      {/* Outer rings */}
      {[0, 1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${90 + i * 55}px`,
            height: `${90 + i * 55}px`,
            border: `1px solid rgba(0,245,255,${0.25 - i * 0.05})`,
          }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 6 + i * 4, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Spinning arcs */}
      <motion.div
        className="absolute w-60 h-60 rounded-full border-2 border-transparent"
        style={{ borderTopColor: "#a855f7", borderRightColor: "#00f5ff" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-48 h-48 rounded-full border border-transparent"
        style={{ borderBottomColor: "#f59e0b", borderLeftColor: "#ec4899" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-36 h-36 rounded-full border border-transparent"
        style={{ borderTopColor: "#22c55e", borderRightColor: "#f59e0b" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />

      {/* Center avatar */}
      <motion.div
        className="relative w-36 h-36 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(0,245,255,0.15), rgba(245,158,11,0.1))",
          border: "2px solid rgba(168,85,247,0.5)",
          boxShadow: "0 0 50px rgba(124,58,237,0.5), 0 0 100px rgba(0,245,255,0.15), inset 0 0 40px rgba(124,58,237,0.15)",
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-5xl">🤖</div>
      </motion.div>

      {/* Pulse rings */}
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{ width: "148px", height: "148px", borderColor: "rgba(168,85,247,0.4)" }}
          animate={{ scale: [1, 3], opacity: [0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 1, ease: "easeOut" }}
        />
      ))}

      {/* Orbiting dots */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <motion.div
          key={i}
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{
            top: `${50 - 44 * Math.sin((deg * Math.PI) / 180)}%`,
            left: `${50 + 44 * Math.cos((deg * Math.PI) / 180)}%`,
            background: ["#a855f7","#00f5ff","#f59e0b","#ec4899","#22c55e","#00f5ff","#a855f7","#f59e0b"][i],
            boxShadow: `0 0 10px ${["#a855f7","#00f5ff","#f59e0b","#ec4899","#22c55e","#00f5ff","#a855f7","#f59e0b"][i]}`,
          }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.3, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
        />
      ))}

      {/* Corner stat badges */}
      {[
        { label: "🎯 99.4%", sub: "Accuracy", angle: 315, dist: 52 },
        { label: "⚡ 3yr+",  sub: "Experience", angle: 45, dist: 52 },
        { label: "🏆 15+",   sub: "Projects", angle: 135, dist: 52 },
        { label: "🔬 ML/AI", sub: "Specialist", angle: 225, dist: 52 },
      ].map(({ label, sub, angle, dist }, i) => (
        <motion.div
          key={i}
          className="absolute text-center"
          style={{
            top: `${50 - dist * Math.sin((angle * Math.PI) / 180)}%`,
            left: `${50 + dist * Math.cos((angle * Math.PI) / 180)}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 + i * 0.15, type: "spring" }}
        >
          <div className="px-2 py-1 rounded-lg text-[10px] font-mono whitespace-nowrap"
            style={{
              background: "rgba(10,14,26,0.9)",
              border: "1px solid rgba(168,85,247,0.3)",
              color: "#e2e8f0",
              backdropFilter: "blur(8px)",
            }}>
            <div className="font-bold text-cyan-400">{label}</div>
            <div className="text-white/40">{sub}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Ambient blobs */}
      <div className="ambient-blob blob-animate w-[700px] h-[700px] opacity-15 -top-60 -left-60"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
      <div className="ambient-blob blob-animate w-[600px] h-[600px] opacity-10 -bottom-40 -right-40"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)", animationDelay: "4s" }} />
      <div className="ambient-blob blob-animate w-[400px] h-[400px] opacity-8 top-1/3 left-1/3"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent)", animationDelay: "2s" }} />

      {/* Floating emojis */}
      {floatEmojis.map(({ emoji, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none"
          style={{ left: x, top: y }}
          animate={{ y: [0, -20, 0], rotate: [-5, 5, -5], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-6 py-24 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div className="space-y-6">
            {/* Status badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs"
              style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.35)" }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ boxShadow: ["0 0 4px #00ff88", "0 0 16px #00ff88", "0 0 4px #00ff88"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span style={{ color: "rgba(216,180,254,0.9)" }}>✨ Open to Opportunities</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <p className="font-mono text-sm tracking-widest uppercase mb-3" style={{ color: "rgba(168,85,247,0.7)" }}>
                &gt; Hello, World! 👋
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="gradient-text-alt">Hi, I&apos;m</span>
                <br />
                <motion.span
                  className="gradient-text inline-block"
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  Sarathi Kumar K
                </motion.span>
              </h1>
            </motion.div>

            <motion.div
              className="text-lg md:text-xl text-white/60 font-light flex items-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Zap size={16} className="text-yellow-400 flex-shrink-0" />
              Software Developer · AI Engineer · Biometric Systems
            </motion.div>

            <motion.div
              className="flex items-center gap-3 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Terminal size={18} className="text-cyan-400 flex-shrink-0" />
              <TypeWriter />
            </motion.div>

            {/* Live code terminal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <LiveCodeTerminal />
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <motion.a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
                style={{ background: "linear-gradient(135deg, #00f5ff, #0066ff)", color: "#0a0e1a" }}
                whileHover={{ scale: 1.06, boxShadow: "0 0 35px rgba(0,245,255,0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={16} /> 📄 Download Resume
              </motion.a>
              <motion.button
                onClick={() => scrollTo("#contact")}
                className="btn-neon flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={16} /> 💬 Contact Me
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div
              className="flex items-center gap-4 pt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {[
                { icon: Github,   href: "https://github.com",   label: "GitHub",   emoji: "🐙" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", emoji: "💼" },
                { icon: Mail, href: "mailto:sarathikumar.k21@gmail.com", label: "Email", emoji: "📧" },
              ].map(({ icon: Icon, href, label, emoji }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={`${emoji} ${label}`}
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white/50 hover:text-cyan-400 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                  whileHover={{ scale: 1.2, borderColor: "rgba(0,245,255,0.6)", boxShadow: "0 0 20px rgba(0,245,255,0.4)" }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right: HUD orb */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
          >
            <HUDOrb />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo("#about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-cyan-400 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs font-mono tracking-widest">SCROLL DOWN</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown size={22} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
