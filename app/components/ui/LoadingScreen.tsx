"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/* ── "Hello World" typed on the big background screen ── */
const helloLines = [
  { text: 'print("Hello, World! 👋")', color: "#00f5ff" },
  { text: "# Welcome to my portfolio", color: "#6b7280" },
  { text: "name = 'Sarathi Kumar K'", color: "#a855f7" },
  { text: "role = 'AI Engineer 🤖'", color: "#f59e0b" },
  { text: "print(f'Hi, I am {name}')", color: "#00f5ff" },
  { text: "# Loading awesome stuff... 🚀", color: "#22c55e" },
];

/* ── Small dino terminal lines ── */
const dinoLines = [
  { text: "import ai, biometrics", color: "#00f5ff" },
  { text: "model.load('sarathi_v2')", color: "#a855f7" },
  { text: "accuracy = 99.4  # 🎯", color: "#22c55e" },
  { text: "deploy(portfolio=True)", color: "#f59e0b" },
];

/* ─────────────── BIG BACKGROUND MONITOR ─────────────── */
function BigMonitor({ inView }: { inView: boolean }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [displayed, setDisplayed] = useState<{ text: string; color: string }[]>([]);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const b = setInterval(() => setBlink(v => !v), 530);
    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (lineIdx >= helloLines.length) return;
    const line = helloLines[lineIdx].text;
    if (charIdx < line.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), 38 + Math.random() * 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, helloLines[lineIdx]]);
        setLineIdx(l => l + 1);
        setCharIdx(0);
      }, 260);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, inView]);

  const currentLine = lineIdx < helloLines.length ? helloLines[lineIdx].text.slice(0, charIdx) : "";
  const currentColor = lineIdx < helloLines.length ? helloLines[lineIdx].color : "#f1f5f9";

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 1 }}
    >
      {/* Monitor bezel */}
      <div
        className="relative"
        style={{
          width: "min(780px, 88vw)",
          marginTop: "-60px",
        }}
      >
        {/* Screen outer */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "#020810",
            border: "2px solid rgba(0,245,255,0.15)",
            boxShadow: "0 0 60px rgba(0,245,255,0.06), 0 0 120px rgba(168,85,247,0.04)",
          }}
        >
          {/* Scanline overlay */}
          <div className="absolute inset-0 pointer-events-none z-10"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
            }} />

          {/* Title bar */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5"
            style={{ background: "rgba(0,245,255,0.03)" }}>
            <div className="w-3 h-3 rounded-full bg-red-500/60"/>
            <div className="w-3 h-3 rounded-full bg-yellow-500/60"/>
            <div className="w-3 h-3 rounded-full bg-green-500/60"/>
            <div className="flex-1 text-center font-mono text-xs text-white/25">
              sarathi_portfolio.py — Python 3.11 🐍
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                style={{ boxShadow: "0 0 6px #00ff88" }}/>
              <span className="text-[10px] font-mono text-emerald-400/60">RUNNING</span>
            </div>
          </div>

          {/* Code area */}
          <div className="p-6 font-mono text-sm" style={{ minHeight: 220 }}>
            {/* Line numbers + code */}
            {displayed.map((line, i) => (
              <motion.div
                key={i}
                className="flex gap-4 mb-1"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
              >
                <span className="text-white/15 text-xs pt-0.5 w-6 text-right select-none flex-shrink-0">
                  {i + 1}
                </span>
                <span style={{ color: line.color }}>{line.text}</span>
              </motion.div>
            ))}
            {lineIdx < helloLines.length && (
              <div className="flex gap-4 mb-1">
                <span className="text-white/15 text-xs pt-0.5 w-6 text-right select-none flex-shrink-0">
                  {displayed.length + 1}
                </span>
                <span style={{ color: currentColor }}>
                  {currentLine}
                  <span
                    className="inline-block w-2.5 h-4 rounded-sm align-middle ml-0.5"
                    style={{ background: currentColor, opacity: blink ? 1 : 0, boxShadow: `0 0 8px ${currentColor}` }}
                  />
                </span>
              </div>
            )}
            {lineIdx >= helloLines.length && (
              <motion.div
                className="flex gap-4 mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="text-white/15 text-xs w-6 text-right select-none">▶</span>
                <span className="text-emerald-400">
                  Hello, World! 👋
                  <br/>
                  Hi, I am Sarathi Kumar K
                  <br/>
                  <span className="text-white/40 text-xs">Process finished with exit code 0 ✅</span>
                </span>
              </motion.div>
            )}
          </div>

          {/* Bottom status bar */}
          <div className="px-5 py-2 flex items-center gap-4 border-t border-white/5 text-[10px] font-mono text-white/25"
            style={{ background: "rgba(0,245,255,0.02)" }}>
            <span>🐍 Python 3.11</span>
            <span>UTF-8</span>
            <span>Ln {displayed.length + 1}</span>
            <div className="ml-auto text-emerald-400/50">● sarathi_ai</div>
          </div>
        </div>

        {/* Monitor stand */}
        <div className="flex justify-center">
          <div style={{ width: 80, height: 16, background: "#0d1a36", borderRadius: "0 0 4px 4px", borderTop: "none",
            boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }} />
        </div>
        <div className="flex justify-center">
          <div style={{ width: 140, height: 8, background: "#0a1428", borderRadius: 4 }} />
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────── DINO WITH LAPTOP (small, front) ─────────────── */
function DinoAtLaptop() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [displayed, setDisplayed] = useState<{ text: string; color: string }[]>([]);
  const [blink, setBlink] = useState(true);
  const [armUp, setArmUp] = useState(false);

  useEffect(() => {
    const b = setInterval(() => setBlink(v => !v), 500);
    return () => clearInterval(b);
  }, []);

  useEffect(() => {
    if (lineIdx >= dinoLines.length) {
      const t = setTimeout(() => { setDisplayed([]); setLineIdx(0); setCharIdx(0); }, 2500);
      return () => clearTimeout(t);
    }
    const line = dinoLines[lineIdx].text;
    if (charIdx < line.length) {
      const t = setTimeout(() => { setCharIdx(c => c + 1); setArmUp(v => !v); }, 50 + Math.random() * 30);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, dinoLines[lineIdx]]);
        setLineIdx(l => l + 1); setCharIdx(0);
      }, 280);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx]);

  const currentLine = lineIdx < dinoLines.length ? dinoLines[lineIdx].text.slice(0, charIdx) : "";
  const currentColor = lineIdx < dinoLines.length ? dinoLines[lineIdx].color : "#f1f5f9";

  return (
    <motion.div
      className="relative flex flex-col items-center z-20"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* SVG Dino + laptop */}
      <svg viewBox="0 0 200 180" width="200" height="180" xmlns="http://www.w3.org/2000/svg">
        {/* Laptop base */}
        <rect x="20" y="130" width="160" height="12" rx="4" fill="#1a2744" stroke="#00f5ff" strokeWidth="1.5"/>
        {/* Screen */}
        <rect x="30" y="62" width="140" height="70" rx="5" fill="#060c1a" stroke="#00f5ff" strokeWidth="1.5"/>
        <rect x="35" y="67" width="130" height="60" rx="3" fill="#030814"/>

        {/* Code lines on dino laptop screen (tiny) */}
        {displayed.slice(-3).map((l, i) => (
          <text key={i} x="40" y={76 + i * 10} fontSize="5" fontFamily="monospace" fill={l.color} opacity="0.9">
            {l.text.slice(0, 22)}
          </text>
        ))}
        {lineIdx < dinoLines.length && (
          <text x="40" y={76 + Math.min(displayed.length, 2) * 10} fontSize="5" fontFamily="monospace" fill={currentColor} opacity="0.9">
            {currentLine.slice(0, 22)}
            {blink && <tspan fill={currentColor}>|</tspan>}
          </text>
        )}

        {/* Dino body */}
        <ellipse cx="108" cy="98" rx="22" ry="26" fill="#22c55e"/>
        {/* Head */}
        <ellipse cx="128" cy="72" rx="18" ry="15" fill="#22c55e"/>
        {/* Snout */}
        <ellipse cx="143" cy="77" rx="10" ry="7" fill="#16a34a"/>
        {/* Eye */}
        <circle cx="136" cy="67" r="4" fill="white"/>
        <circle cx="137.5" cy="67" r="2" fill="#0a0e1a"/>
        <circle cx="138" cy="66.5" r="0.8" fill="white"/>
        {/* Smile */}
        <path d="M138 79 Q143 83 149 79" stroke="#15803d" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <rect x="140" y="79" width="2.5" height="3" rx="0.8" fill="white"/>
        <rect x="144" y="79" width="2.5" height="2.5" rx="0.8" fill="white"/>

        {/* LEFT ARM typing */}
        <g transform={armUp ? "rotate(-28, 95, 104)" : "rotate(-8, 95, 104)"} style={{ transition: "transform 0.07s" }}>
          <path d="M95 104 Q83 116 77 130" stroke="#16a34a" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <circle cx="75" cy="132" r="4" fill="#16a34a"/>
        </g>
        {/* RIGHT ARM typing */}
        <g transform={armUp ? "rotate(8, 122, 104)" : "rotate(28, 122, 104)"} style={{ transition: "transform 0.07s" }}>
          <path d="M122 104 Q133 116 138 130" stroke="#16a34a" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <circle cx="140" cy="132" r="4" fill="#16a34a"/>
        </g>

        {/* Tail */}
        <path d="M88 112 Q70 126 56 118 Q50 113 58 108" stroke="#22c55e" strokeWidth="8" fill="none" strokeLinecap="round"/>
        <circle cx="57" cy="107" r="5" fill="#16a34a"/>

        {/* Legs */}
        <rect x="98" y="120" width="10" height="14" rx="5" fill="#16a34a"/>
        <rect x="114" y="120" width="10" height="14" rx="5" fill="#16a34a"/>
        <ellipse cx="103" cy="135" rx="8" ry="3.5" fill="#15803d"/>
        <ellipse cx="119" cy="135" rx="8" ry="3.5" fill="#15803d"/>

        {/* Spikes */}
        {[0,1,2,3].map(i => (
          <polygon key={i}
            points={`${93+i*6},${90-i} ${97+i*6},${81-i} ${101+i*6},${90-i}`}
            fill="#15803d"
          />
        ))}

        {/* Sparkles */}
        {blink && <>
          <circle cx="165" cy="55" r="2.5" fill="#f59e0b" opacity="0.8"/>
          <circle cx="170" cy="65" r="1.5" fill="#00f5ff" opacity="0.6"/>
          <circle cx="52" cy="60" r="1.5" fill="#a855f7" opacity="0.7"/>
        </>}
      </svg>

      {/* Small floating terminal label */}
      <motion.div
        className="mt-1 px-3 py-1 rounded-lg font-mono text-xs"
        style={{
          background: "rgba(6,12,26,0.9)",
          border: "1px solid rgba(0,245,255,0.25)",
          color: "#00f5ff",
          boxShadow: "0 0 14px rgba(0,245,255,0.15)",
        }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🦕 Dino is coding... ⌨️
      </motion.div>
    </motion.div>
  );
}

/* ─────────────── MAIN LOADING SCREEN ─────────────── */
export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted) return;
    const delay = setTimeout(() => setStarted(true), 200);
    return () => clearTimeout(delay);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(timer); setTimeout(() => setLoading(false), 900); return 100; }
        return Math.min(p + Math.random() * 5, 100);
      });
    }, 130);
    return () => clearInterval(timer);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(160deg, #020810 0%, #070c1a 50%, #040912 100%)" }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          {/* Grid bg */}
          <div className="absolute inset-0 grid-bg opacity-15" />

          {/* Ambient blobs */}
          <div className="ambient-blob blob-animate w-[600px] h-[600px] opacity-10"
            style={{ background: "radial-gradient(circle, #00f5ff, transparent)", top: "-15%", left: "-15%" }} />
          <div className="ambient-blob blob-animate w-[500px] h-[500px] opacity-8"
            style={{ background: "radial-gradient(circle, #a855f7, transparent)", bottom: "-15%", right: "-15%", animationDelay: "3s" }} />

          {/* ── BIG VIRTUAL MONITOR (background) ── */}
          <BigMonitor inView={started} />

          {/* ── DINO (foreground, bottom center) ── */}
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2">
            <DinoAtLaptop />
          </div>

          {/* ── TITLE (top) ── */}
          <motion.div
            className="absolute top-8 left-1/2 -translate-x-1/2 text-center z-30"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-cyan-400/50 uppercase mb-1">
              &gt; Booting Portfolio...
            </p>
            <h1 className="text-xl md:text-2xl font-black gradient-text tracking-wider">
              Sarathi Kumar K
            </h1>
            <p className="text-xs font-mono mt-0.5 tracking-widest" style={{ color: "rgba(168,85,247,0.6)" }}>
              🧠 AI ENGINEER · ⚡ BIOMETRIC SYSTEMS
            </p>
          </motion.div>

          {/* ── PROGRESS (bottom) ── */}
          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[340px] z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex justify-between text-xs font-mono mb-2" style={{ color: "rgba(0,245,255,0.55)" }}>
              <span>
                {progress < 25 && "🦕 Waking up the dino..."}
                {progress >= 25 && progress < 55 && "⚡ Compiling AI modules..."}
                {progress >= 55 && progress < 80 && "🧠 Loading neural nets..."}
                {progress >= 80 && progress < 96 && "🔬 Running diagnostics..."}
                {progress >= 96 && "🚀 Ready!"}
              </span>
              <span>{Math.floor(progress)}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
              <motion.div
                className="h-full rounded-full relative overflow-hidden"
                style={{ background: "linear-gradient(90deg, #00f5ff, #a855f7, #f59e0b)" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              >
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)", animation: "shimmer 1.5s infinite" }} />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
