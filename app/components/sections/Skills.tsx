"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

const skillCategories = [
  {
    name: "Languages",
    emoji: "💻",
    color: "#00f5ff",
    skills: [
      { name: "Python",     level: 95 },
      { name: "C++",        level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 78 },
      { name: "SQL",        level: 82 },
      { name: "Dart",       level: 72 },
    ],
  },
  {
    name: "AI / ML",
    emoji: "🧠",
    color: "#a855f7",
    skills: [
      { name: "TensorFlow",  level: 90 },
      { name: "PyTorch",     level: 85 },
      { name: "OpenCV",      level: 92 },
      { name: "Scikit-learn",level: 88 },
      { name: "Transformers",level: 80 },
      { name: "NLP",         level: 78 },
    ],
  },
  {
    name: "Frameworks",
    emoji: "⚡",
    color: "#0066ff",
    skills: [
      { name: "React",   level: 82 },
      { name: "FastAPI", level: 88 },
      { name: "Flutter", level: 75 },
      { name: "Django",  level: 80 },
      { name: "Flask",   level: 85 },
      { name: "Node.js", level: 72 },
    ],
  },
  {
    name: "Desktop & DB",
    emoji: "🗄️",
    color: "#00ff88",
    skills: [
      { name: "MFC/Win32",  level: 88 },
      { name: "Qt",         level: 75 },
      { name: "PostgreSQL", level: 82 },
      { name: "MySQL",      level: 80 },
      { name: "MongoDB",    level: 78 },
      { name: "SQLite",     level: 85 },
    ],
  },
];

/* ── Orbiting rings data ── */
const innerRing = [
  { name: "Python",  emoji: "🐍", color: "#3b82f6" },
  { name: "C++",     emoji: "⚡", color: "#00f5ff" },
  { name: "Java",    emoji: "☕", color: "#f59e0b" },
  { name: "JS",      emoji: "💛", color: "#facc15" },
  { name: "SQL",     emoji: "🗄️", color: "#a855f7" },
  { name: "Dart",    emoji: "🎯", color: "#06b6d4" },
];

const middleRing = [
  { name: "TensorFlow", emoji: "🔥", color: "#ef4444" },
  { name: "PyTorch",    emoji: "🧠", color: "#f97316" },
  { name: "OpenCV",     emoji: "👁️",  color: "#22c55e" },
  { name: "React",      emoji: "⚛️", color: "#38bdf8" },
  { name: "FastAPI",    emoji: "🚀", color: "#10b981" },
  { name: "Flutter",    emoji: "🦋", color: "#60a5fa" },
  { name: "Django",     emoji: "🎸", color: "#34d399" },
  { name: "Scikit",     emoji: "📊", color: "#f59e0b" },
];

const outerRing = [
  { name: "Docker",    emoji: "🐳", color: "#38bdf8" },
  { name: "Git",       emoji: "🌿", color: "#f97316" },
  { name: "MongoDB",   emoji: "🍃", color: "#22c55e" },
  { name: "Postgres",  emoji: "🐘", color: "#818cf8" },
  { name: "Linux",     emoji: "🐧", color: "#e2e8f0" },
  { name: "Firebase",  emoji: "🔥", color: "#fbbf24" },
  { name: "Node.js",   emoji: "💚", color: "#4ade80" },
  { name: "MFC",       emoji: "🖥️", color: "#94a3b8" },
  { name: "NLP",       emoji: "🤖", color: "#c084fc" },
  { name: "AI/ML",     emoji: "🧬", color: "#a855f7" },
];

interface OrbitItem { name: string; emoji: string; color: string; }

function OrbitRing({
  items, radius, duration, clockwise,
}: {
  items: OrbitItem[]; radius: number; duration: number; clockwise: boolean;
}) {
  return (
    <>
      {/* Ring track */}
      <div
        className="absolute rounded-full"
        style={{
          width: radius * 2,
          height: radius * 2,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: `0 0 20px rgba(168,85,247,0.04)`,
        }}
      />
      {/* Rotating wrapper */}
      <motion.div
        className="absolute"
        style={{ width: radius * 2, height: radius * 2, left: "50%", top: "50%",
          marginLeft: -radius, marginTop: -radius }}
        animate={{ rotate: clockwise ? 360 : -360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {items.map((item, i) => {
          const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2;
          const x = radius + radius * Math.cos(angle);
          const y = radius + radius * Math.sin(angle);
          return (
            <motion.div
              key={item.name}
              className="absolute flex flex-col items-center gap-0.5 cursor-default"
              style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
              animate={{ rotate: clockwise ? -360 : 360 }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
              whileHover={{ scale: 1.35, zIndex: 10 }}
            >
              {/* Icon pill */}
              <motion.div
                className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl select-none"
                style={{
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}40`,
                  boxShadow: `0 0 10px ${item.color}20`,
                  minWidth: 48,
                }}
                whileHover={{
                  background: `${item.color}30`,
                  boxShadow: `0 0 20px ${item.color}60`,
                  borderColor: item.color,
                }}
              >
                <span style={{ fontSize: radius > 200 ? 14 : 18 }}>{item.emoji}</span>
                <span
                  className="font-mono font-bold leading-none"
                  style={{
                    fontSize: radius > 200 ? 8 : 9,
                    color: item.color,
                    textShadow: `0 0 8px ${item.color}`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.name}
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </>
  );
}

function TechOrbit() {
  return (
    <div className="relative mx-auto" style={{ width: 620, height: 620 }}>
      {/* Rings */}
      <OrbitRing items={innerRing}  radius={110} duration={12}  clockwise={true}  />
      <OrbitRing items={middleRing} radius={195} duration={22}  clockwise={false} />
      <OrbitRing items={outerRing}  radius={290} duration={35}  clockwise={true}  />

      {/* Glow halos */}
      {[110, 195, 290].map((r, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: r * 2, height: r * 2,
            left: "50%", top: "50%",
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, transparent 85%, ${["#00f5ff","#a855f7","#22c55e"][i]}08 100%)`,
          }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Center hub */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative flex flex-col items-center justify-center rounded-full"
          style={{
            width: 100, height: 100,
            background: "radial-gradient(135deg, rgba(168,85,247,0.25), rgba(0,245,255,0.12))",
            border: "2px solid rgba(168,85,247,0.5)",
            boxShadow: "0 0 40px rgba(168,85,247,0.4), 0 0 80px rgba(0,245,255,0.1)",
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span style={{ fontSize: 32 }}>🧠</span>
          <span className="text-[9px] font-mono text-cyan-400/70 tracking-widest mt-0.5">TECH</span>
        </motion.div>

        {/* Center pulse rings */}
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-purple-500/20"
            style={{ width: 100, height: 100 }}
            animate={{ scale: [1, 2.8], opacity: [0.6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.83, ease: "easeOut" }}
          />
        ))}
      </div>
    </div>
  );
}

function SkillBar({ name, level, color, inView }: { name: string; level: number; color: string; inView: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-white/70 font-mono">{name}</span>
        <span className="font-mono font-bold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden relative">
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(90deg, transparent 60%, rgba(255,255,255,0.3), transparent)", animation: "shimmer 2s infinite" }} />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Ambient blobs */}
      <div className="ambient-blob blob-animate w-[500px] h-[500px] opacity-10 bottom-0 left-0"
        style={{ background: "radial-gradient(circle, #0066ff, transparent)" }} />
      <div className="ambient-blob blob-animate w-[400px] h-[400px] opacity-8 top-0 right-0"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)", animationDelay: "2s" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">
            &gt; tech.stack.render() 🚀
          </p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Skills & Technologies</h2>
          <p className="text-white/40 mt-3 font-mono text-sm">
            🌀 Hover over the orbiting tech — they&apos;re all alive!
          </p>
          <div className="w-32 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, #a855f7, transparent)" }} />
        </motion.div>

        {/* ── ORBIT ANIMATION ── */}
        <motion.div
          className="flex justify-center mb-20 overflow-hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Scale down on small screens */}
          <div className="scale-[0.55] sm:scale-[0.7] md:scale-[0.85] lg:scale-100 origin-top">
            <TechOrbit />
          </div>
        </motion.div>

        {/* Divider */}
        <div className="section-divider mb-16" />

        {/* ── SKILL BARS ── */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-6">
              📊 Proficiency Levels
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {skillCategories.map((cat, i) => (
                <motion.button
                  key={cat.name}
                  onClick={() => setActiveCategory(i)}
                  className="px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 flex items-center gap-1.5"
                  style={{
                    background: activeCategory === i ? `${cat.color}20` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${activeCategory === i ? cat.color : "rgba(255,255,255,0.08)"}`,
                    color: activeCategory === i ? cat.color : "rgba(255,255,255,0.45)",
                    boxShadow: activeCategory === i ? `0 0 20px ${cat.color}35` : "none",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{cat.emoji}</span> {cat.name}
                </motion.button>
              ))}
            </div>

            <motion.div
              key={activeCategory}
              className="glass p-6 hud-corner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="text-lg">{skillCategories[activeCategory].emoji}</span>
                <span className="font-mono text-xs tracking-widest uppercase font-bold"
                  style={{ color: skillCategories[activeCategory].color }}>
                  {skillCategories[activeCategory].name}
                </span>
              </div>
              <div className="space-y-5">
                {skillCategories[activeCategory].skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <SkillBar
                      name={skill.name}
                      level={skill.level}
                      color={skillCategories[activeCategory].color}
                      inView={inView}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Stats cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-6">
              🏆 Quick Stats
            </h3>
            {[
              { label: "Languages Mastered",     value: "6+",   emoji: "💻", color: "#00f5ff", sub: "Python, C++, JS, TS, SQL, Dart" },
              { label: "AI/ML Frameworks",        value: "8+",   emoji: "🧠", color: "#a855f7", sub: "TensorFlow, PyTorch, OpenCV…" },
              { label: "Projects Delivered",      value: "15+",  emoji: "🚀", color: "#f59e0b", sub: "Biometric, Web, Desktop, Mobile" },
              { label: "Biometric Accuracy",      value: "99.4%",emoji: "🎯", color: "#22c55e", sub: "Face + Iris recognition systems" },
            ].map(({ label, value, emoji, color, sub }, i) => (
              <motion.div
                key={label}
                className="glass p-5 flex items-center gap-5 card-glow-hover"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.12 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl"
                  style={{ background: `${color}12`, border: `1px solid ${color}30` }}>
                  {emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-white/40 uppercase tracking-wider mb-1">{label}</div>
                  <div className="font-black text-2xl" style={{ color }}>{value}</div>
                  <div className="text-xs text-white/30 mt-0.5 truncate">{sub}</div>
                </div>
                <motion.div
                  className="w-2 h-10 rounded-full flex-shrink-0"
                  style={{ background: `linear-gradient(to bottom, ${color}, transparent)` }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tech badge cloud */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          {[...innerRing, ...middleRing, ...outerRing].map((tech, i) => (
            <motion.span
              key={tech.name + i}
              className="px-3 py-1.5 rounded-full text-xs font-mono cursor-default flex items-center gap-1"
              style={{
                background: `${tech.color}10`,
                border: `1px solid ${tech.color}25`,
                color: "rgba(255,255,255,0.55)",
              }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.9 + i * 0.025 }}
              whileHover={{
                scale: 1.12,
                background: `${tech.color}22`,
                borderColor: tech.color,
                color: tech.color,
                boxShadow: `0 0 14px ${tech.color}50`,
              }}
            >
              <span>{tech.emoji}</span> {tech.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
