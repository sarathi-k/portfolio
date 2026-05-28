"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Code2, Cpu, Monitor, BarChart3, Wifi, Terminal, Settings } from "lucide-react";

const experiences = [
  {
    role: "Software Developer",
    company: "CAMS Biometrics",
    period: "Current · Full-time",
    duration: "Present",
    type: "Full-time",
    color: "#00f5ff",
    icon: Briefcase,
    emoji: "🚀",
    responsibilities: [
      {
        icon: Cpu,
        emoji: "🔬",
        title: "Biometric System Development",
        desc: "Engineered enterprise biometric attendance and access control systems integrating multiple fingerprint/face recognition device SDKs.",
      },
      {
        icon: Monitor,
        emoji: "🖥️",
        title: "Desktop Application Engineering",
        desc: "Built high-performance C++/MFC desktop applications for biometric device management with real-time device communication.",
      },
      {
        icon: Code2,
        emoji: "🔌",
        title: "Device Integration",
        desc: "Developed robust device communication protocols for real-time synchronization across large deployments of biometric hardware.",
      },
      {
        icon: BarChart3,
        emoji: "📊",
        title: "Attendance Management Systems",
        desc: "Designed and implemented end-to-end attendance tracking systems with advanced analytics, scheduling, and reporting features.",
      },
      {
        icon: Wifi,
        emoji: "📡",
        title: "Real-time Device Communication",
        desc: "Built low-latency communication layers handling simultaneous connections from hundreds of biometric devices.",
      },
    ],
    techUsed: ["C++", "MFC", "Python", "FastAPI", "OpenCV", "React", "PostgreSQL", "Biometric SDK"],
  },
  {
    role: "C++ Developer & Desktop Application Developer",
    company: "CAMS Biometrics",
    period: "8 Months · Full-time",
    duration: "8 Months",
    type: "Full-time",
    color: "#a855f7",
    icon: Terminal,
    emoji: "⚡",
    responsibilities: [
      {
        icon: Terminal,
        emoji: "⚡",
        title: "C++ Application Development",
        desc: "Developed and maintained high-performance C++ applications for biometric device management, including real-time data processing and hardware interfacing.",
      },
      {
        icon: Monitor,
        emoji: "🖥️",
        title: "MFC Desktop UI Development",
        desc: "Designed and built Windows desktop UIs using MFC (Microsoft Foundation Classes) for biometric attendance terminals and control panels.",
      },
      {
        icon: Settings,
        emoji: "🔧",
        title: "Windows System Programming",
        desc: "Implemented Win32 APIs for system-level programming — device drivers, inter-process communication, and Windows service development.",
      },
      {
        icon: Cpu,
        emoji: "🧩",
        title: "SDK Integration",
        desc: "Integrated third-party biometric SDKs (fingerprint, face, iris) into desktop applications, handling device pairing, enrollment, and verification flows.",
      },
      {
        icon: Code2,
        emoji: "🐛",
        title: "Performance Optimization & Debugging",
        desc: "Profiled and optimized C++ code for memory efficiency and speed; resolved complex bugs in multi-threaded device communication modules.",
      },
    ],
    techUsed: ["C++", "MFC", "Win32 API", "Visual Studio", "Qt", "Biometric SDK", "SQLite", "TCP/IP"],
  },
];

/* ── Tech logo colors for the "Tech Used" pills ── */
const techColors: Record<string, string> = {
  "C++": "#00f5ff", "MFC": "#0066ff", "Python": "#3b82f6", "FastAPI": "#22c55e",
  "OpenCV": "#f59e0b", "React": "#38bdf8", "PostgreSQL": "#818cf8", "Biometric SDK": "#ff6b35",
  "Win32 API": "#94a3b8", "Visual Studio": "#a855f7", "Qt": "#22d3ee", "SQLite": "#f97316",
  "TCP/IP": "#00ff88",
};

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-80 h-80 opacity-10 top-1/4 right-0"
        style={{ background: "radial-gradient(circle, #0066ff, transparent)" }} />
      <div className="ambient-blob blob-animate w-60 h-60 opacity-8 bottom-1/4 left-0"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)", animationDelay: "2s" }} />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">
            &gt; career.timeline 💼
          </p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Experience</h2>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical timeline spine */}
          <div className="absolute left-6 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, #00f5ff60, #a855f760, transparent)" }} />

          <div className="space-y-16">
            {experiences.map((exp, expIdx) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.role + exp.period}
                  className="relative"
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: expIdx * 0.2 }}
                >
                  {/* Company header */}
                  <div className="flex items-start gap-4 mb-8">
                    <motion.div
                      className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                      style={{
                        background: `${exp.color}18`,
                        border: `2px solid ${exp.color}50`,
                        boxShadow: `0 0 20px ${exp.color}30`,
                      }}
                      animate={{ boxShadow: [`0 0 20px ${exp.color}30`, `0 0 35px ${exp.color}60`, `0 0 20px ${exp.color}30`] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: expIdx * 0.8 }}
                    >
                      {exp.emoji}
                    </motion.div>

                    <div className="glass p-5 flex-1 hud-corner"
                      style={{ borderColor: `${exp.color}20` }}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                          <p className="font-semibold mt-0.5" style={{ color: exp.color }}>{exp.company}</p>
                        </div>
                        <div className="text-right flex flex-col items-end gap-1">
                          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold"
                            style={{ background: `${exp.color}15`, border: `1px solid ${exp.color}40`, color: exp.color }}>
                            ⏱ {exp.duration}
                          </span>
                          <span className="text-xs text-white/40 font-mono">{exp.type}</span>
                        </div>
                      </div>

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
                        {exp.techUsed.map(tech => (
                          <span key={tech} className="text-[10px] px-2 py-0.5 rounded-full font-mono"
                            style={{
                              background: `${techColors[tech] || "#6b7280"}15`,
                              border: `1px solid ${techColors[tech] || "#6b7280"}30`,
                              color: techColors[tech] || "#9ca3af",
                            }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="ml-16 space-y-4">
                    {exp.responsibilities.map((item, i) => {
                      const ItemIcon = item.icon;
                      return (
                        <motion.div
                          key={item.title}
                          className="glass p-5 group relative overflow-hidden"
                          initial={{ opacity: 0, x: 20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.4 + expIdx * 0.2 + i * 0.08 }}
                          whileHover={{ scale: 1.02, x: 4 }}
                        >
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{ background: `linear-gradient(135deg, ${exp.color}06, transparent)` }} />
                          {/* Timeline dot */}
                          <motion.div
                            className="absolute -left-10 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                            style={{ background: exp.color }}
                            animate={{ boxShadow: [`0 0 6px ${exp.color}`, `0 0 16px ${exp.color}`, `0 0 6px ${exp.color}`] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                          />
                          <div className="flex items-start gap-3">
                            <div className="text-lg flex-shrink-0">{item.emoji}</div>
                            <div>
                              <h4 className="font-semibold text-sm text-white mb-1">{item.title}</h4>
                              <p className="text-xs text-white/55 leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
