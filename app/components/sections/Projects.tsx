"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef, useState } from "react";
import { ExternalLink, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    emoji: "🖐️",
    badge: "🏆 Featured",
    title: "CAMS Biometric Management System",
    subtitle: "Enterprise Biometric Platform",
    color: "#00f0ff",
    gradient: "linear-gradient(135deg, rgba(0,240,255,0.12), rgba(124,58,237,0.08))",
    description: "🏢 Enterprise-grade biometric attendance & employee management system with real-time device integration, fingerprint enrollment, multi-device sync, and a stunning dark cyber dashboard.",
    tech: ["C++", "MFC", "SQLite", "Device SDK", "Win32"],
    features: ["🔌 Device Integration", "👥 Employee Mgmt", "📊 Analytics", "🔄 Sync", "📄 Reports"],
    stars: 5,
  },
  {
    id: 2,
    emoji: "❤️",
    badge: "🤖 AI / ML",
    title: "AI Heart Disease Prediction",
    subtitle: "Healthcare AI Platform",
    color: "#ec4899",
    gradient: "linear-gradient(135deg, rgba(236,72,153,0.12), rgba(124,58,237,0.08))",
    description: "🩺 AI-powered cardiovascular disease prediction using ML, deep learning, transformer architectures, a smart recommendation engine, and DeepSeek AI for real-time health insights.",
    tech: ["Python", "TensorFlow", "Scikit-learn", "Flask", "Transformers"],
    features: ["🧠 Neural Networks", "🔮 Transformers", "💊 Recommendations", "📈 Analytics", "⚡ DeepSeek AI"],
    stars: 5,
  },
  {
    id: 3,
    emoji: "💸",
    badge: "💡 Smart Finance",
    title: "AI Expense Tracking System",
    subtitle: "Smart Finance Analytics",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(236,72,153,0.06))",
    description: "💰 Intelligent expense tracking with AI-driven category prediction, beautiful analytics dashboards, spending insights, and automated financial management powered by ML.",
    tech: ["Python", "React", "FastAPI", "PostgreSQL", "ML"],
    features: ["🤖 AI Categories", "📊 Dashboards", "💡 Insights", "📱 Responsive", "🔐 Secure"],
    stars: 4,
  },
  {
    id: 4,
    emoji: "📹",
    badge: "📱 Cross-Platform",
    title: "Flutter Video Calling App",
    subtitle: "Real-time Communication",
    color: "#22c55e",
    gradient: "linear-gradient(135deg, rgba(34,197,94,0.12), rgba(0,240,255,0.06))",
    description: "🎥 Beautiful cross-platform video calling & instant messaging app with HD video, real-time group chat, low-bandwidth optimization, and end-to-end encrypted calls.",
    tech: ["Flutter", "Agora", "Firebase", "Dart", "WebRTC"],
    features: ["📞 HD Video Calls", "💬 Real-time Chat", "📶 Low Bandwidth", "🔒 Encrypted", "🌍 Cross-Platform"],
    stars: 4,
  },
  {
    id: 5,
    emoji: "👁️",
    badge: "🔒 Security AI",
    title: "AI Face Recognition Security",
    subtitle: "Computer Vision Security",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, rgba(168,85,247,0.12), rgba(236,72,153,0.08))",
    description: "🛡️ Real-time AI face recognition with advanced anti-spoofing, liveness detection, and smart access control integration — enterprise security powered by deep learning.",
    tech: ["Python", "OpenCV", "Deep Learning", "TensorFlow", "FastAPI"],
    features: ["👤 Recognition", "🚫 Anti-Spoofing", "💓 Liveness", "🔐 Access Control", "📋 Logs"],
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={11} fill={i <= count ? "#f59e0b" : "none"}
          stroke={i <= count ? "#f59e0b" : "rgba(255,255,255,0.2)"} />
      ))}
    </div>
  );
}

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setTilt({
      x: ((e.clientY - cy) / (rect.height / 2)) * 9,
      y: -((e.clientX - cx) / (rect.width / 2)) * 9,
    });
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative rounded-2xl overflow-hidden cursor-default"
      style={{
        background: "rgba(8,6,22,0.85)",
        border: `1px solid rgba(255,255,255,0.06)`,
        transformStyle: "preserve-3d",
        transform: hovered
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(4px)`
          : "perspective(900px) rotateX(0) rotateY(0)",
        transition: hovered ? "transform 0.08s ease" : "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.7, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
    >
      {/* Dynamic spotlight */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 200px at ${mousePos.x}% ${mousePos.y}%, ${project.color}18, transparent 70%)`,
          }}
        />
      )}

      {/* Top glow bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      {/* Gradient bg */}
      <div className="absolute inset-0 opacity-50" style={{ background: project.gradient }} />

      <div className="relative p-6 flex flex-col gap-4 h-full">
        {/* Header row */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {/* Emoji icon */}
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{ background: `${project.color}18`, border: `1px solid ${project.color}30`, boxShadow: `0 0 20px ${project.color}20` }}
            >
              {project.emoji}
            </div>
            <div>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}>
                {project.badge}
              </span>
              <h3 className="font-bold text-white text-sm mt-1 leading-snug">{project.title}</h3>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <StarRating count={project.stars} />
            <ExternalLink size={14} className="text-white/20 group-hover:text-white/50 transition-colors" />
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xs font-mono tracking-wide" style={{ color: `${project.color}99` }}>
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-xs text-white/60 leading-relaxed flex-1">{project.description}</p>

        {/* Feature chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.features.map(f => (
            <span key={f} className="text-xs px-2 py-1 rounded-lg font-medium"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.55)" }}>
              {f}
            </span>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
          {project.tech.map(t => (
            <span key={t} className="tech-badge"
              style={{ background: `${project.color}10`, border: `1px solid ${project.color}25`, color: project.color }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.04 });

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Ambient blobs — design 3 */}
      <div className="ambient-blob blob-animate w-[500px] h-[500px] opacity-12 -top-20 -left-20"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
      <div className="ambient-blob blob-animate w-80 h-80 opacity-10 bottom-0 right-0"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)", animationDelay: "4s" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-purple-400/60 text-sm tracking-widest uppercase mb-3">
            🚀 portfolio.projects
          </p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Featured Projects</h2>
          <p className="text-white/40 mt-4 max-w-lg mx-auto text-sm">
            ✨ Real-world systems built with passion — from biometric platforms to AI healthcare solutions
          </p>
          <div className="w-32 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #a855f7, #00f0ff, transparent)" }} />
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          className="text-center text-white/25 text-xs font-mono mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          🛠️ More projects available on GitHub · All projects production-ready
        </motion.p>
      </div>
    </section>
  );
}
