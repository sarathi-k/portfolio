"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const codeLines = [
  { text: "import torch, cv2, numpy as np", color: "#00f5ff" },
  { text: "from biometrics import FaceNet, IrisNet", color: "#a855f7" },
  { text: "model = BiometricAI(layers=128)", color: "#f1f5f9" },
  { text: "def authenticate(scan):", color: "#f59e0b" },
  { text: "    features = model.extract(scan)", color: "#a855f7" },
  { text: "    score = model.match(features)", color: "#a855f7" },
  { text: "    return score > 0.97  # 97% threshold", color: "#6b7280" },
  { text: "# 🚀 AI system online — accuracy: 99.4%", color: "#22c55e" },
];

const floatingEmojis = ["🤖", "🧠", "⚡", "🔬", "💻", "🛸", "✨", "🎯"];

function FloatingEmoji({ emoji, delay }: { emoji: string; delay: number }) {
  return (
    <motion.div
      className="absolute text-2xl pointer-events-none select-none"
      style={{ left: `${10 + Math.random() * 80}%`, top: `${10 + Math.random() * 80}%` }}
      initial={{ opacity: 0, y: 20, scale: 0.5 }}
      animate={{ opacity: [0, 0.7, 0.7, 0], y: [-20, -80], scale: [0.5, 1, 1, 0.3] }}
      transition={{ delay, duration: 4, repeat: Infinity, repeatDelay: Math.random() * 6 }}
    >
      {emoji}
    </motion.div>
  );
}

function CodeTyping() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [displayed, setDisplayed] = useState<{ text: string; color: string }[]>([]);
  const [blink, setBlink] = useState(true);
  const [armUp, setArmUp] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const b = setInterval(() => setBlink(v => !v), 500);
    return () => clearInterval(b);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (lineIdx >= codeLines.length) return;
    const line = codeLines[lineIdx].text;
    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setCharIdx(c => c + 1);
        setArmUp(v => !v);
      }, 45 + Math.random() * 30);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, codeLines[lineIdx]]);
        setLineIdx(l => l + 1);
        setCharIdx(0);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, mounted]);

  const currentLine = lineIdx < codeLines.length ? codeLines[lineIdx].text.slice(0, charIdx) : "";
  const currentColor = lineIdx < codeLines.length ? codeLines[lineIdx].color : "#f1f5f9";

  return (
    <div className="flex flex-col items-center gap-8">
      {/* BIG Dino with laptop */}
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: 220, height: 200 }}
      >
        <svg viewBox="0 0 220 200" width="220" height="200" xmlns="http://www.w3.org/2000/svg">
          {/* Glow behind dino */}
          <ellipse cx="110" cy="180" rx="70" ry="12" fill="#22c55e" opacity="0.15" filter="url(#glow)"/>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="6" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="screenGlow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Laptop base */}
          <rect x="25" y="148" width="170" height="14" rx="5" fill="#1a2744" stroke="#00f5ff" strokeWidth="2"/>
          {/* Laptop hinge */}
          <rect x="65" y="145" width="90" height="5" rx="2" fill="#0d1a36"/>
          {/* Laptop screen outer */}
          <rect x="35" y="72" width="150" height="76" rx="6" fill="#0a0e1a" stroke="#00f5ff" strokeWidth="2"/>
          {/* Screen inner glow */}
          <rect x="40" y="77" width="140" height="66" rx="3" fill="#030814"/>
          {/* Screen glow overlay */}
          <rect x="40" y="77" width="140" height="66" rx="3" fill="rgba(0,245,255,0.03)" filter="url(#screenGlow)"/>

          {/* Code lines on screen */}
          <rect x="46" y="84" width="72" height="3" rx="1.5" fill="#00f5ff" opacity="0.9"/>
          <rect x="46" y="91" width="100" height="3" rx="1.5" fill="#a855f7" opacity="0.8"/>
          <rect x="46" y="98" width="88" height="3" rx="1.5" fill="#f1f5f9" opacity="0.7"/>
          <rect x="46" y="105" width="60" height="3" rx="1.5" fill="#f59e0b" opacity="0.8"/>
          <rect x="52" y="112" width="80" height="3" rx="1.5" fill="#a855f7" opacity="0.6"/>
          <rect x="52" y="119" width="76" height="3" rx="1.5" fill="#a855f7" opacity="0.5"/>
          {/* Active cursor on screen */}
          <rect x="46" y="126" width="10" height="3" rx="1.5" fill="#00f5ff" opacity={blink ? 1 : 0}/>
          {/* Screen reflection */}
          <path d="M40 77 Q110 85 180 77" stroke="white" strokeWidth="0.5" fill="none" opacity="0.04"/>

          {/* Dino body */}
          <ellipse cx="115" cy="105" rx="26" ry="30" fill="#22c55e"/>
          {/* Dino head */}
          <ellipse cx="137" cy="72" rx="20" ry="18" fill="#22c55e"/>
          {/* Snout */}
          <ellipse cx="154" cy="78" rx="12" ry="9" fill="#16a34a"/>
          {/* Eye white */}
          <circle cx="146" cy="66" r="5" fill="white"/>
          <circle cx="148" cy="66" r="2.5" fill="#0a0e1a"/>
          <circle cx="149" cy="65" r="1" fill="white"/>
          {/* Nostril */}
          <circle cx="161" cy="76" r="1.5" fill="#15803d"/>
          {/* Smile */}
          <path d="M150 82 Q156 88 164 82" stroke="#15803d" strokeWidth="2" fill="none" strokeLinecap="round"/>
          {/* Teeth */}
          <rect x="152" y="82" width="3" height="4" rx="1" fill="white"/>
          <rect x="157" y="82" width="3" height="3" rx="1" fill="white"/>

          {/* Left arm — typing alternating */}
          <g transform={armUp ? "rotate(-30, 100, 112)" : "rotate(-10, 100, 112)"} style={{ transition: "transform 0.07s" }}>
            <path d="M100 112 Q86 126 80 142" stroke="#16a34a" strokeWidth="9" fill="none" strokeLinecap="round"/>
            <circle cx="78" cy="144" r="5" fill="#16a34a"/>
          </g>
          {/* Right arm — typing alternating */}
          <g transform={armUp ? "rotate(10, 135, 112)" : "rotate(30, 135, 112)"} style={{ transition: "transform 0.07s" }}>
            <path d="M135 112 Q148 126 154 142" stroke="#16a34a" strokeWidth="9" fill="none" strokeLinecap="round"/>
            <circle cx="156" cy="144" r="5" fill="#16a34a"/>
          </g>

          {/* Tail */}
          <path d="M92 120 Q70 136 55 126 Q48 120 58 114" stroke="#22c55e" strokeWidth="10" fill="none" strokeLinecap="round"/>
          <circle cx="57" cy="113" r="6" fill="#16a34a"/>

          {/* Legs */}
          <rect x="104" y="130" width="12" height="18" rx="6" fill="#16a34a"/>
          <rect x="122" y="130" width="12" height="18" rx="6" fill="#16a34a"/>
          {/* Feet */}
          <ellipse cx="110" cy="149" rx="9" ry="4" fill="#15803d"/>
          <ellipse cx="128" cy="149" rx="9" ry="4" fill="#15803d"/>

          {/* Spikes */}
          {[0,1,2,3,4].map(i => (
            <polygon key={i}
              points={`${100+i*7},${96-i*1.5} ${104+i*7},${84-i*1.5} ${108+i*7},${96-i*1.5}`}
              fill="#15803d"
            />
          ))}

          {/* Sparkles */}
          {blink && <>
            <circle cx="180" cy="58" r="3" fill="#f59e0b" opacity="0.9"/>
            <circle cx="186" cy="70" r="2" fill="#00f5ff" opacity="0.7"/>
            <circle cx="68" cy="65" r="2" fill="#a855f7" opacity="0.8"/>
            <circle cx="60" cy="78" r="1.5" fill="#00f5ff" opacity="0.5"/>
          </>}
          {!blink && <>
            <circle cx="183" cy="56" r="2" fill="#f59e0b" opacity="0.6"/>
            <circle cx="65" cy="68" r="2.5" fill="#00f5ff" opacity="0.5"/>
            <circle cx="188" cy="80" r="1.5" fill="#a855f7" opacity="0.6"/>
          </>}

          {/* Typing indicator dots */}
          {[0,1,2].map(i => (
            <circle key={i} cx={76 + i * 8} cy={160} r="2.5"
              fill="#00f5ff"
              opacity={blink && i === (Math.floor(Date.now() / 300) % 3) ? 1 : 0.2}
            />
          ))}
        </svg>

        {/* Ground glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-4 rounded-full blur-lg opacity-40"
          style={{ background: "radial-gradient(ellipse, #22c55e, transparent)" }} />
      </motion.div>

      {/* Big code terminal */}
      <motion.div
        className="w-[360px] rounded-2xl overflow-hidden"
        style={{
          background: "#060c1a",
          border: "1px solid rgba(0,245,255,0.3)",
          boxShadow: "0 0 50px rgba(0,245,255,0.12), 0 0 100px rgba(124,58,237,0.08)",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* Terminal titlebar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5"
          style={{ background: "rgba(0,245,255,0.05)" }}>
          <div className="w-3 h-3 rounded-full bg-red-500 opacity-80"/>
          <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80"/>
          <div className="w-3 h-3 rounded-full bg-green-500 opacity-80"/>
          <div className="flex-1 text-center text-xs font-mono text-white/40">sarathi_ai.py — AI Portfolio</div>
        </div>

        {/* Code area */}
        <div className="p-4 font-mono text-sm space-y-1 min-h-[160px]">
          {/* Prompt line */}
          <div className="text-emerald-400/60 text-xs mb-2">$ python sarathi_ai.py</div>

          {displayed.map((line, i) => (
            <motion.div
              key={i}
              className="flex gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-white/20 select-none text-xs pt-0.5 w-5 text-right flex-shrink-0">
                {(i + 1).toString()}
              </span>
              <span style={{ color: line.color }}>{line.text}</span>
            </motion.div>
          ))}

          {lineIdx < codeLines.length && (
            <div className="flex gap-3">
              <span className="text-white/20 select-none text-xs pt-0.5 w-5 text-right flex-shrink-0">
                {(displayed.length + 1).toString()}
              </span>
              <span style={{ color: currentColor }}>
                {currentLine}
                <span
                  className="inline-block w-2 h-4 align-middle ml-0.5 rounded-sm"
                  style={{ background: "#00f5ff", opacity: blink ? 1 : 0, boxShadow: "0 0 8px #00f5ff" }}
                />
              </span>
            </div>
          )}

          {lineIdx >= codeLines.length && (
            <motion.div
              className="mt-2 text-emerald-400 text-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ✓ Portfolio loaded successfully 🎉
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 700);
          return 100;
        }
        return Math.min(p + Math.random() * 6, 100);
      });
    }, 120);
    return () => clearInterval(timer);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #030812 0%, #080c1a 50%, #060a16 100%)" }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Grid */}
          <div className="absolute inset-0 grid-bg opacity-20" />

          {/* Ambient blobs */}
          <div className="ambient-blob blob-animate w-[500px] h-[500px] opacity-15"
            style={{ background: "radial-gradient(circle, #00f5ff, transparent)", top: "0%", left: "-10%" }} />
          <div className="ambient-blob blob-animate w-[400px] h-[400px] opacity-12"
            style={{ background: "radial-gradient(circle, #a855f7, transparent)", bottom: "0%", right: "-10%", animationDelay: "3s" }} />
          <div className="ambient-blob blob-animate w-[300px] h-[300px] opacity-8"
            style={{ background: "radial-gradient(circle, #f59e0b, transparent)", top: "50%", right: "20%", animationDelay: "1.5s" }} />

          {/* Floating emojis */}
          {floatingEmojis.map((emoji, i) => (
            <FloatingEmoji key={i} emoji={emoji} delay={i * 0.8} />
          ))}

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Title */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-xs font-mono tracking-[0.3em] text-cyan-400/50 uppercase mb-2">
                &gt; Booting Portfolio...
              </div>
              <h1 className="text-2xl md:text-3xl font-black gradient-text tracking-wider">
                Sarathi Kumar K
              </h1>
              <p className="text-xs font-mono mt-1 tracking-widest" style={{ color: "rgba(168,85,247,0.7)" }}>
                🧠 AI ENGINEER · ⚡ BIOMETRIC SYSTEMS · 🤖 ML DEVELOPER
              </p>
            </motion.div>

            {/* Dino + terminal */}
            <CodeTyping />

            {/* Progress bar */}
            <motion.div
              className="w-[360px] space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex justify-between text-xs font-mono" style={{ color: "rgba(0,245,255,0.6)" }}>
                <span>
                  {progress < 25 && "🦕 Initializing AI modules..."}
                  {progress >= 25 && progress < 50 && "⚡ Loading biometric systems..."}
                  {progress >= 50 && progress < 75 && "🧠 Compiling neural networks..."}
                  {progress >= 75 && progress < 95 && "🔬 Running diagnostics..."}
                  {progress >= 95 && "🚀 System ready!"}
                </span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <motion.div
                  className="h-full rounded-full relative overflow-hidden"
                  style={{ background: "linear-gradient(90deg, #00f5ff, #a855f7, #f59e0b)" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                >
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)", animation: "shimmer 1.5s infinite" }} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
